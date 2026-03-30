function fmt(n) {
  return '$' + Math.round(Math.abs(n)).toLocaleString('en-US');
}

function fmtPct(n) {
  return n.toFixed(1) + '%';
}

function Results({ roi, paybackPeriod, totalNetProfit, monthlyNetProfit }) {
  const profitable = monthlyNetProfit > 0;

  return (
    <div className="card">
      <h2 className="card-title">Results</h2>

      <div className="results-grid">
        <div className="result-item">
          <span className="result-label">ROI</span>
          <span className={`result-value ${roi >= 0 ? 'positive' : 'negative'}`}>
            {fmtPct(roi)}
          </span>
        </div>

        <div className="result-item">
          <span className="result-label">Payback Period</span>
          <span className={`result-value ${profitable ? 'positive' : 'negative'}`}>
            {paybackPeriod !== null ? `${paybackPeriod} months` : 'Never'}
          </span>
        </div>

        <div className="result-item result-item--wide">
          <span className="result-label">Total Net Profit</span>
          <span className={`result-value ${totalNetProfit >= 0 ? 'positive' : 'negative'}`}>
            {totalNetProfit < 0 ? '-' : ''}{fmt(totalNetProfit)}
          </span>
        </div>

        <div className="result-item result-item--wide">
          <span className="result-label">Monthly Net Profit</span>
          <span className={`result-value ${monthlyNetProfit >= 0 ? 'positive' : 'negative'}`}>
            {monthlyNetProfit < 0 ? '-' : ''}{fmt(monthlyNetProfit)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Results;
