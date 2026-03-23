import { useState } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import CashFlowChart from './components/CashFlowChart';
import { calculateROI } from './utils/calculations';

const DEFAULTS = {
  initialInvestment: 100000,
  monthlyRevenue: 15000,
  monthlyCosts: 5000,
  period: 12,
};

function App() {
  const [values, setValues] = useState(DEFAULTS);
  const { roi, paybackPeriod, totalNetProfit, cashFlowData } = calculateROI(values);

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <h1 className="app-title">ROI Calculator</h1>
          <p className="app-subtitle">Estimate the return on your business investment</p>
        </div>
      </header>

      <main className="main">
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
  );
}

export default App;
