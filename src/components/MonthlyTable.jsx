import { useState } from 'react';

function fmt(n) {
  return n.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

function MonthlyTable({ cashFlowData, monthlyRevenue, monthlyCosts, label, color }) {
  const [visible, setVisible] = useState(false);

  const monthlyNetProfit = monthlyRevenue - monthlyCosts;
  const breakEvenMonth = cashFlowData.find((row) => row.cashFlow >= 0)?.month ?? null;

  return (
    <div className="card">
      <div className="table-header">
        <h2 className="card-title" style={color ? { borderBottomColor: color } : {}}>
          {label || 'Monthly Breakdown'}
        </h2>
        <button className="toggle-btn" onClick={() => setVisible((v) => !v)}>
          {visible ? 'Hide Table' : 'Show Table'}
        </button>
      </div>

      {visible && (
        <div className="table-wrapper">
          <table className="breakdown-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Revenue</th>
                <th>Costs</th>
                <th>Net Profit</th>
                <th>Cumulative Cash Flow</th>
              </tr>
            </thead>
            <tbody>
              {cashFlowData.map((row, i) => {
                const isBreakEven = row.month === breakEvenMonth;
                const rowClass = isBreakEven
                  ? 'row-breakeven'
                  : i % 2 === 0
                  ? 'row-even'
                  : 'row-odd';

                return (
                  <tr key={row.month} className={rowClass}>
                    <td className="col-center">
                      {row.month}
                      {isBreakEven && <span className="breakeven-tag">Break-even</span>}
                    </td>
                    <td>${fmt(monthlyRevenue)}</td>
                    <td>${fmt(monthlyCosts)}</td>
                    <td className={monthlyNetProfit >= 0 ? 'positive' : 'negative'}>
                      ${fmt(monthlyNetProfit)}
                    </td>
                    <td className={row.cashFlow >= 0 ? 'positive' : 'negative'}>
                      ${fmt(row.cashFlow)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MonthlyTable;
