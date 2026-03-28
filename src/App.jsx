import { useState } from 'react'
import InputForm from './components/InputForm'
import Results from './components/Results'
import CashFlowChart from './components/CashFlowChart'
import { calculateROI } from './utils/calculations'

const DEFAULTS = {
  initialInvestment: 100000,
  monthlyRevenue: 15000,
  monthlyCosts: 5000,
  period: 12,
}

export default function App() {
  const [values, setValues] = useState(DEFAULTS)

  const { roi, paybackPeriod, totalNetProfit, cashFlowData } = calculateROI(values)

  return (
    <div className="page">
      <header className="header">
        <h1>ROI Calculator</h1>
        <p>Enter your investment details to see projected returns</p>
      </header>

      <main className="layout">
        <div className="col-left">
          <InputForm values={values} onChange={setValues} />
        </div>
        <div className="col-right">
          <Results roi={roi} paybackPeriod={paybackPeriod} totalNetProfit={totalNetProfit} />
          <CashFlowChart data={cashFlowData} />
        </div>
      </main>
    </div>
  )
}
