import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLOR_1 = '#2563eb';
const COLOR_2 = '#f59e0b';

function formatY(value) {
  if (Math.abs(value) >= 1000) {
    return `$${(value / 1000).toFixed(0)}k`;
  }
  return `$${value}`;
}

function CustomTooltip({ active, payload, label, comparing }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="tooltip-month">Month {label}</p>
      {payload.map((entry) =>
        entry.value !== null && entry.value !== undefined ? (
          <p key={entry.dataKey} className="tooltip-row" style={{ color: entry.color }}>
            {comparing ? `${entry.name}: ` : ''}
            <span className={entry.value >= 0 ? 'positive' : 'negative'}>
              ${entry.value.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </span>
          </p>
        ) : null
      )}
    </div>
  );
}

function CashFlowChart({ data, data2 }) {
  const comparing = !!data2;
  const maxLen = Math.max(data.length, (data2 || []).length);

  const chartData = Array.from({ length: maxLen }, (_, i) => ({
    month: i + 1,
    'Scenario 1': data[i]?.cashFlow ?? null,
    ...(comparing ? { 'Scenario 2': data2[i]?.cashFlow ?? null } : {}),
  }));

  return (
    <div className="card">
      <h2 className="card-title">Cumulative Cash Flow</h2>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="month"
            label={{ value: 'Month', position: 'insideBottomRight', offset: -5, fontSize: 12 }}
            tick={{ fontSize: 12 }}
          />
          <YAxis tickFormatter={formatY} tick={{ fontSize: 12 }} width={55} />
          <Tooltip content={(props) => <CustomTooltip {...props} comparing={comparing} />} />
          {comparing && <Legend verticalAlign="top" height={32} />}
          <ReferenceLine y={0} stroke="#9ca3af" strokeDasharray="6 3" strokeWidth={2} />
          <Line
            type="monotone"
            dataKey="Scenario 1"
            stroke={COLOR_1}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: COLOR_1 }}
            connectNulls={false}
          />
          {comparing && (
            <Line
              type="monotone"
              dataKey="Scenario 2"
              stroke={COLOR_2}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: COLOR_2 }}
              connectNulls={false}
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CashFlowChart;
