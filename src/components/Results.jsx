function fmt(n) {
  return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

function Results({ roi, paybackPeriod, totalNetProfit, label, color }) {
  const profitable = totalNetProfit >= 0;

  return (
    <div className="card">
      <h2 className="card-title" style={color ? { borderBottomColor: color } : {}}>
        {label || 'Results'}
      </h2>

      <div className="metrics">
        <div className="metric">
          <span className="metric-label">ROI</span>
          <span className={`metric-value ${profitable ? 'positive' : 'negative'}`}>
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
          <span className={`metric-value ${profitable ? 'positive' : 'negative'}`}>
            ${fmt(totalNetProfit)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Results;
