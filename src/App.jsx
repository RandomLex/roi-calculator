import { useState } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import CashFlowChart from './components/CashFlowChart';
import MonthlyTable from './components/MonthlyTable';
import { calculateROI } from './utils/calculations';

const DEFAULTS = {
  initialInvestment: 100000,
  monthlyRevenue: 15000,
  monthlyCosts: 5000,
  period: 12,
};

const COLOR_1 = '#2563eb';
const COLOR_2 = '#f59e0b';

function App() {
  const [values, setValues] = useState(DEFAULTS);
  const [values2, setValues2] = useState(DEFAULTS);
  const [comparing, setComparing] = useState(false);

  const r1 = calculateROI(values);
  const r2 = calculateROI(values2);

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div>
            <h1 className="app-title">ROI Calculator</h1>
            <p className="app-subtitle">Estimate the return on your business investment</p>
          </div>
          <button
            className={`compare-btn${comparing ? ' active' : ''}`}
            onClick={() => setComparing((c) => !c)}
          >
            {comparing ? '✕ Remove Comparison' : '⇄ Compare Scenario'}
          </button>
        </div>
      </header>

      <main className="main">
        {!comparing ? (
          <div className="layout">
            <div className="col-left">
              <InputForm values={values} onChange={setValues} idPrefix="s1" />
            </div>
            <div className="col-right">
              <Results roi={r1.roi} paybackPeriod={r1.paybackPeriod} totalNetProfit={r1.totalNetProfit} />
              <CashFlowChart data={r1.cashFlowData} />
              <MonthlyTable
                cashFlowData={r1.cashFlowData}
                monthlyRevenue={values.monthlyRevenue}
                monthlyCosts={values.monthlyCosts}
              />
            </div>
          </div>
        ) : (
          <div className="compare-layout">
            <div className="compare-forms">
              <InputForm values={values} onChange={setValues} label="Scenario 1" color={COLOR_1} idPrefix="s1" />
              <InputForm values={values2} onChange={setValues2} label="Scenario 2" color={COLOR_2} idPrefix="s2" />
            </div>
            <div className="compare-results">
              <Results
                roi={r1.roi} paybackPeriod={r1.paybackPeriod} totalNetProfit={r1.totalNetProfit}
                label="Scenario 1 Results" color={COLOR_1}
              />
              <Results
                roi={r2.roi} paybackPeriod={r2.paybackPeriod} totalNetProfit={r2.totalNetProfit}
                label="Scenario 2 Results" color={COLOR_2}
              />
            </div>
            <CashFlowChart data={r1.cashFlowData} data2={r2.cashFlowData} />
            <div className="compare-forms">
              <MonthlyTable
                cashFlowData={r1.cashFlowData}
                monthlyRevenue={values.monthlyRevenue}
                monthlyCosts={values.monthlyCosts}
                label="Scenario 1 Breakdown"
                color={COLOR_1}
              />
              <MonthlyTable
                cashFlowData={r2.cashFlowData}
                monthlyRevenue={values2.monthlyRevenue}
                monthlyCosts={values2.monthlyCosts}
                label="Scenario 2 Breakdown"
                color={COLOR_2}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
