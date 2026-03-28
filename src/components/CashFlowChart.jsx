import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  defs,
  linearGradient,
  stop,
} from 'recharts'

function formatDollar(value) {
  return '$' + new Intl.NumberFormat('en-US').format(Math.round(value))
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #000',
      padding: '0.75rem 1rem',
      fontSize: '0.8rem',
    }}>
      <div style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#717171', marginBottom: '0.35rem' }}>
        Month {label}
      </div>
      <div style={{ fontWeight: 300, fontSize: '1rem', color: '#060606' }}>
        {formatDollar(payload[0].value)}
      </div>
    </div>
  )
}

export default function CashFlowChart({ data }) {
  return (
    <div className="card">
      <h2 className="card-title">Cumulative Cash Flow</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
          <defs>
            <linearGradient id="epamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0078c2" />
              <stop offset="47%" stopColor="#0047ff" />
              <stop offset="100%" stopColor="#8453d2" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: '#717171', fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif' }}
            axisLine={{ stroke: '#060606' }}
            tickLine={false}
            label={{ value: 'Month', position: 'insideBottom', offset: -10, fontSize: 11, fill: '#717171', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}
          />
          <YAxis
            tickFormatter={formatDollar}
            tick={{ fontSize: 10, fill: '#717171', fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif' }}
            axisLine={false}
            tickLine={false}
            width={95}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            y={0}
            stroke="#717171"
            strokeDasharray="6 3"
            label={{ value: 'Break-even', position: 'insideTopLeft', fontSize: 10, fill: '#717171', fontWeight: 700, letterSpacing: '0.08em' }}
          />
          <Line
            type="monotone"
            dataKey="cashFlow"
            stroke="url(#epamGradient)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4, fill: '#0047ff', strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
