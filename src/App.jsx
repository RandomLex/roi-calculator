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
        <div className="header-brand">EPAM <span>ROI</span> Calculator</div>
        <div className="header-label">Business Investment Tool</div>
      </header>

      <main className="main">
        <div className="hero">
          <h1 className="hero-title">Return on<br />Investment</h1>
          <p className="hero-subtitle">Enter your investment parameters to see projected returns and payback timeline.</p>
        </div>

        <div className="layout">
          <div className="col-left">
            <InputForm values={values} onChange={setValues} />
          </div>
          <div className="col-right">
            <Results roi={roi} paybackPeriod={paybackPeriod} totalNetProfit={totalNetProfit} />
            <CashFlowChart data={cashFlowData} />
          </div>
        </div>
      </main>
    </div>
  )
}
