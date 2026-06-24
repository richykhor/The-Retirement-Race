import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px

st.set_page_config(page_title="The Retirement Race 🏁", layout="wide")

st.title("The Retirement Race 🏁")
st.caption("EPF vs. S&P 500 – Educational Dashboard")

# --- SIDEBAR INPUTS ---
st.sidebar.header("Investment Parameters")

initial_capital = st.sidebar.number_input("Initial Capital (RM)", min_value=0, value=10000, step=1000)
total_investment = st.sidebar.number_input("Monthly Contribution (RM)", min_value=0, value=500, step=100)
investment_years = st.sidebar.number_input("Investment Years", min_value=1, value=30, step=1)

st.sidebar.subheader("Portfolio Allocation")
epf_percentage = st.sidebar.slider("EPF Allocation (%)", min_value=0, max_value=100, value=50, step=1)
stock_percentage = 100 - epf_percentage

st.sidebar.subheader("Expected Annual Returns")
epf_rate = st.sidebar.number_input("EPF Annual Rate (%)", value=5.5, step=0.1)
stock_rate = st.sidebar.number_input("Stock Market Rate (%)", value=9.0, step=0.1)
inflation_rate = st.sidebar.number_input("Inflation Rate (%)", value=3.0, step=0.1)

# Risk parameter
st.sidebar.subheader("Stress Testing")
crash_percent = st.sidebar.slider("Market Crash Simulation (%)", min_value=0, max_value=50, value=30)

# --- CALCULATIONS ---
def calculate_detailed_fva(initial, monthly_pmt, annual_rate, months):
    if months < 0: return []
    monthly_rate = (1 + annual_rate) ** (1 / 12) - 1
    
    current_total = initial
    cumulative_deposits = 0
    
    values = [{
        "Month": 0,
        "Initial": initial,
        "Deposits": 0,
        "Interest": 0,
        "Total": current_total
    }]
    
    for m in range(1, months + 1):
        interest_for_month = current_total * monthly_rate
        current_total += interest_for_month + monthly_pmt
        cumulative_deposits += monthly_pmt
        
        values.append({
            "Month": m,
            "Initial": initial,
            "Deposits": cumulative_deposits,
            "Interest": current_total - initial - cumulative_deposits,
            "Total": current_total
        })
    return values

# Inputs
months = int(investment_years * 12)
epf_initial = initial_capital * (epf_percentage / 100)
stock_initial = initial_capital * (stock_percentage / 100)
epf_monthly_pmt = (epf_percentage / 100) * total_investment
stock_monthly_pmt = (stock_percentage / 100) * total_investment

epf_rate_dec = epf_rate / 100
stock_rate_dec = stock_rate / 100
inflation_rate_dec = inflation_rate / 100

# Compute paths
epf_100_path = calculate_detailed_fva(initial_capital, total_investment, epf_rate_dec, months)
stock_100_path = calculate_detailed_fva(initial_capital, total_investment, stock_rate_dec, months)

epf_hybrid_path = calculate_detailed_fva(epf_initial, epf_monthly_pmt, epf_rate_dec, months)
stock_hybrid_path = calculate_detailed_fva(stock_initial, stock_monthly_pmt, stock_rate_dec, months)

hybrid_path = []
for i in range(months + 1):
    epf_val = epf_hybrid_path[i]
    stock_val = stock_hybrid_path[i]
    hybrid_path.append({
        "Month": i,
        "Initial": epf_val["Initial"] + stock_val["Initial"],
        "Deposits": epf_val["Deposits"] + stock_val["Deposits"],
        "Interest": epf_val["Interest"] + stock_val["Interest"],
        "Total": epf_val["Total"] + stock_val["Total"],
        "EPF Portion": epf_val["Total"],
        "Stock Portion": stock_val["Total"]
    })

# Final values
epf_100_final = epf_100_path[-1]["Total"]
stock_100_final = stock_100_path[-1]["Total"]
hybrid_final = hybrid_path[-1]["Total"]
epf_hybrid_final = epf_hybrid_path[-1]["Total"]
stock_hybrid_final = stock_hybrid_path[-1]["Total"]

real_value_hybrid = hybrid_final / ((1 + inflation_rate_dec) ** investment_years)

# --- SUMMARY CARDS ---
col1, col2, col3 = st.columns(3)

with col1:
    st.metric(label=f"100% EPF Strategy ({investment_years} yrs)", value=f"RM {epf_100_final:,.2f}")
    
with col2:
    st.metric(label=f"Hybrid Portfolio ({epf_percentage}% EPF / {stock_percentage}% Stock)", value=f"RM {hybrid_final:,.2f}")
    
with col3:
    st.metric(label=f"100% Stock Strategy ({investment_years} yrs)", value=f"RM {stock_100_final:,.2f}")

st.divider()

# --- WEALTH CHART ---
st.subheader("Wealth Growth Over Time")

# Build dataframe for chart
df_chart = pd.DataFrame({
    "Year": [row["Month"] / 12 for row in hybrid_path],
    "100% EPF": [row["Total"] for row in epf_100_path],
    "100% Stock": [row["Total"] for row in stock_100_path],
    "Hybrid Portfolio": [row["Total"] for row in hybrid_path]
})

fig = px.line(df_chart, x="Year", y=["100% EPF", "Hybrid Portfolio", "100% Stock"],
              labels={"value": "Portfolio Value (RM)", "variable": "Strategy"},
              color_discrete_map={
                  "100% EPF": "#10b981", # emerald-500
                  "Hybrid Portfolio": "#6366f1", # indigo-500
                  "100% Stock": "#f59e0b" # amber-500
              })
fig.update_layout(hovermode="x unified")
st.plotly_chart(fig, use_container_width=True)

st.divider()

# --- MATH EXPLANATION ---
st.subheader("How Your Hybrid Portfolio is Calculated")

col_m1, col_m2, col_m3 = st.columns(3)
col_m1.metric("Total Deposits", f"RM {hybrid_path[-1]['Deposits'] + hybrid_path[-1]['Initial']:,.2f}")
col_m2.metric("Total Interest Earned", f"RM {hybrid_path[-1]['Interest']:,.2f}")
col_m3.metric("Inflation-Adjusted Value", f"RM {real_value_hybrid:,.2f}", 
              help="Purchasing power in today's money")

st.write(f"**EPF Component:** RM {epf_hybrid_final:,.2f} ({epf_percentage}% allocation)")
st.write(f"**Stock Component:** RM {stock_hybrid_final:,.2f} ({stock_percentage}% allocation)")

st.divider()

# --- RISK ANALYSIS ---
st.subheader("Risk Analysis: What If The Market Crashes?")
st.write(f"If the stock market crashes by **{crash_percent}%** right at retirement:")

stock_drop = stock_100_final * (crash_percent / 100)
stock_100_crashed = stock_100_final - stock_drop

hybrid_drop = stock_hybrid_final * (crash_percent / 100)
hybrid_crashed = hybrid_final - hybrid_drop

# Display crash scenario metrics
c1, c2, c3 = st.columns(3)
c1.metric("100% EPF (No crash risk)", f"RM {epf_100_final:,.2f}", delta="RM 0.00")
c2.metric("Hybrid Portfolio", f"RM {hybrid_crashed:,.2f}", delta=f"-RM {hybrid_drop:,.2f}")
c3.metric("100% Stock", f"RM {stock_100_crashed:,.2f}", delta=f"-RM {stock_drop:,.2f}")

st.divider()

# --- MARKET HISTORY ---
st.subheader("The Reality of Maximum Drawdowns (MDD)")
st.info("Investing in the S&P 500 means accepting **Maximum Drawdown (MDD)**. In finance, a drop of more than 20% from a historical high is a 'Bear Market.' During this time, your net worth shrinks, and the timeline to 'break even' is often unknown. Let's compare this volatile reality against the EPF's steady compounding.")

st.markdown("#### The Math Trap (Asymmetric Returns)")
st.write("If EPF gives you a 5% dividend, your capital perfectly grows by 5%. But percentage losses and gains in the stock market are asymmetric.")
st.write("- If S&P 500 drops **50%**, you need **+100%** to break even")
st.write("- If S&P 500 drops **80%**, you need **+400%** to break even")
st.caption("This is why massive drawdowns are the ultimate wealth killer. Recovering from a deep crash requires exponential, heroic gains just to get back to zero.")

st.markdown("#### The 'Lost Decades' Risk")
st.write("If you bought the S&P 500 at its peak in 2000 (Dot-com bubble), it took until 2007 just to recover. Shortly after, the 2008 Financial Crisis hit, slashing assets by half again. You wouldn't break even again until 2013.")
st.warning("**For 13 years (2000-2013), S&P 500 capital returns were practically 0%.**\n\nMeanwhile, the EPF uninterruptedly compounded at **5%-6%** annually.")

st.markdown("#### Historical Crashes")
crashes_data = {
    "Historical Event": ["1929 Great Depression", "1973-1974 Stagflation", "1987 Black Monday", "2000 Dot-com Bubble", "2008 Global Financial Crisis", "2020 COVID-19 Crash", "2022 Inflation & Rate Hikes"],
    "Cause": ["Economic collapse, Bank failures", "High inflation, Oil crisis", "Algorithmic trading crash", "Tech overvaluation burst", "Housing bubble & derivatives", "Global lockdowns & panic", "Aggressive Fed tightening"],
    "Max Drawdown": ["-86.00%", "-48.20%", "-33.50%", "-49.10%", "-56.80%", "-33.90%", "-25.40%"],
    "Time to Bottom": ["2.8 yrs", "1.7 yrs", "3 mos", "2.5 yrs", "1.4 yrs", "33 days", "9 mos"],
    "Time Underwater (Total)": ["~28 yrs (to 1954)", "~7.5 yrs", "~2 yrs", "~7 yrs (to 2007)", "~5.5 yrs (to 2013)", "~6 mos (V-shaped)", "~2 yrs (to 2024)"]
}
st.dataframe(pd.DataFrame(crashes_data), hide_index=True)

st.divider()

# --- COMPARISON ---
st.subheader("EPF vs S&P 500 Index Comparison")

comparison_data = {
    "Comparison Dimension": ["Longest Historical Avg Return"],
    "EPF (Traditional Account)": ["7.41% (73 years)"],
    "S&P 500 (Total Return)": ["10.02% (98 years)"]
}
st.dataframe(pd.DataFrame(comparison_data), hide_index=True)

col_epf, col_sp = st.columns(2)

with col_epf:
    st.markdown("### Employees Provident Fund (EPF)")
    st.markdown("**Pros**")
    st.markdown("- **Capital Preservation:** Legally mandated min 2.5% dividend. Principal is strictly protected.")
    st.markdown("- **Zero Volatility:** Continuous upward trajectory. Exceptional psychological comfort.")
    st.markdown("- **Tax Efficiency:** Contributions provide income tax relief; dividends are tax-free.")
    st.markdown("- **Forced Savings:** Prevents premature liquidation during market panics.")
    st.markdown("**Cons**")
    st.markdown("- **Extreme Illiquidity:** Predominantly locked until retirement age. Cannot be easily accessed for immediate ventures.")
    st.markdown("- **Lower Absolute Returns:** Historically trails behind major global equity indices.")
    st.markdown("- **Currency Risk:** Heavily tied to MYR, offering limited hedging against local currency depreciation.")

with col_sp:
    st.markdown("### S&P 500 Index")
    st.markdown("**Pros**")
    st.markdown("- **Superior Compounding:** Significantly higher annualized returns over extended horizons.")
    st.markdown("- **Absolute Flexibility:** Capital can be deployed, scaled back, or liquidated instantly.")
    st.markdown("- **Currency Diversification:** Direct exposure to USD, hedging against emerging market currency fluctuations.")
    st.markdown("**Cons**")
    st.markdown("- **High Volatility:** Subjected to severe market corrections. Drawdowns of 20%-40% are a certainty.")
    st.markdown("- **Future Is Unwritten:** Historical performance does not guarantee future results. Macroeconomic stagnation is a risk.")
    st.markdown("- **Behavioural Tax:** High liquidity demands immense emotional discipline at market bottoms.")

st.divider()

# --- CONCLUSION ---
st.subheader("Investment Conclusion & Allocation Strategy")
st.write("While the **S&P 500** historically provides higher terminal wealth, it comes with high volatility and severe drawdown risks. **EPF** offers zero volatility and guaranteed capital, but at the cost of lower returns and extreme illiquidity until retirement.")
st.write("Investors do not need to make an extreme 'either/or' choice. You can construct a hybrid portfolio optimized around these three dimensions:")

c_conc1, c_conc2, c_conc3 = st.columns(3)

with c_conc1:
    st.markdown("#### 1. Risk Tolerance")
    st.write("You should only increase your S&P 500 allocation if you can sleep soundly during a 30%-50% market collapse and resolutely avoid panic selling. If your emotions are easily affected by paper losses, EPF provides an invaluable psychological comfort zone.")

with c_conc2:
    st.markdown("#### 2. Time Horizon & Age")
    st.write("Young investors have decades to outlast bear markets and should maximize their exposure to index funds. Conversely, those approaching retirement cannot afford a 5-to-7-year 'underwater' period and must shift their core capital back to risk-free assets like EPF.")

with c_conc3:
    st.markdown("#### 3. The 'Barbell' Strategy")
    st.write("Use EPF as your indestructible **'defensive core'** to secure a guaranteed baseline. Use the S&P 500 as an aggressive **'growth engine'** to strive for wealth accumulation. Depending on your financial goals, establish a golden ratio (e.g., 50/50 or 70/30).")

st.divider()

# --- FOOTER ---
st.caption("Group Project by: Ho Jun Chi, Lee Jing Wei, Ku Yong Jie, Tan Qian Yin, Nurul Iman Hannani Binti Ridzuan (MTM3023 K1)")
