import { useState } from 'react';
import './App.css';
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
  const { roi, paybackPeriod, totalNetProfit, monthlyNetProfit, cashFlowData } =
    calculateROI(values);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">ROI Calculator</h1>
        <p className="app-subtitle">Estimate your return on investment in seconds</p>
      </header>

      <main className="app-layout">
        <div className="col-left">
          <InputForm values={values} onChange={setValues} />
        </div>
        <div className="col-right">
          <Results
            roi={roi}
            paybackPeriod={paybackPeriod}
            totalNetProfit={totalNetProfit}
            monthlyNetProfit={monthlyNetProfit}
          />
          <CashFlowChart data={cashFlowData} />
        </div>
      </main>
    </div>
  );
}

export default App;
