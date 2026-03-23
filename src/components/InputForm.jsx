function InputForm({ values, onChange, label, color, idPrefix = 's1' }) {
  function handle(e) {
    const { name, value } = e.target;
    onChange({ ...values, [name]: Number(value) });
  }

  const id = (name) => `${idPrefix}-${name}`;

  return (
    <div className="card">
      <h2 className="card-title" style={color ? { borderBottomColor: color } : {}}>
        {label || 'Investment Details'}
      </h2>

      <div className="field">
        <label htmlFor={id('initialInvestment')}>Initial Investment ($)</label>
        <input
          id={id('initialInvestment')}
          name="initialInvestment"
          type="number"
          min="0"
          value={values.initialInvestment}
          onChange={handle}
        />
      </div>

      <div className="field">
        <label htmlFor={id('monthlyRevenue')}>Expected Monthly Revenue ($)</label>
        <input
          id={id('monthlyRevenue')}
          name="monthlyRevenue"
          type="number"
          min="0"
          value={values.monthlyRevenue}
          onChange={handle}
        />
      </div>

      <div className="field">
        <label htmlFor={id('monthlyCosts')}>Monthly Operating Costs ($)</label>
        <input
          id={id('monthlyCosts')}
          name="monthlyCosts"
          type="number"
          min="0"
          value={values.monthlyCosts}
          onChange={handle}
        />
      </div>

      <div className="field">
        <label htmlFor={id('period')}>Calculation Period (months)</label>
        <select
          id={id('period')}
          name="period"
          value={values.period}
          onChange={handle}
        >
          <option value={12}>12 months</option>
          <option value={24}>24 months</option>
          <option value={36}>36 months</option>
        </select>
      </div>
    </div>
  );
}

export default InputForm;
