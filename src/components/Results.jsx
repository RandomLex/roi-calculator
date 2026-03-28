function fmt(n) {
  return new Intl.NumberFormat('en-US').format(Math.round(n))
}

export default function Results({ roi, paybackPeriod, totalNetProfit }) {
  const roiPositive = roi >= 0

  return (
    <div className="card">
      <h2 className="card-title">Results</h2>
      <div className="metrics">
        <div className="metric">
          <span className="metric-label">ROI</span>
          <span className={`metric-value ${roiPositive ? 'positive' : 'negative'}`}>
            {fmt(roi)}%
          </span>
        </div>
        <div className="metric">
          <span className="metric-label">Payback Period</span>
          <span className="metric-value">
            {paybackPeriod === null ? 'Never' : `${paybackPeriod} months`}
          </span>
        </div>
        <div className="metric">
          <span className="metric-label">Total Net Profit</span>
          <span className={`metric-value ${totalNetProfit >= 0 ? 'positive' : 'negative'}`}>
            ${fmt(totalNetProfit)}
          </span>
        </div>
      </div>
    </div>
  )
}
