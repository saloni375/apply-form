// Draws one field (input, dropdown, textarea, checkbox or file) with its error.
export default function Field({ field, value, error, onChange }) {
  const { name, label, type = 'text', options, hint } = field;
  const props = {
    id: name,
    name,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${name}-error` : undefined,
  };
  const message = error && <span className="error" id={`${name}-error`}>{error}</span>;

  if (type === 'checkbox') {
    return (
      <div className="field">
        <label className="check">
          <input {...props} type="checkbox" checked={value} onChange={(e) => onChange(name, e.target.checked)} />
          {label}
        </label>
        {message}
      </div>
    );
  }

  const change = (e) => onChange(name, e.target.value);
  let control;

  if (options) {
    control = (
      <select {...props} value={value} onChange={change}>
        <option value="">Select</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    );
  } else if (type === 'textarea') {
    control = <textarea {...props} rows={3} value={value} onChange={change} />;
  } else if (type === 'file') {
    control = <input {...props} type="file" accept=".pdf,application/pdf" onChange={(e) => onChange(name, e.target.files[0] ?? null)} />;
  } else {
    control = <input {...props} type={type} step={type === 'number' ? 'any' : undefined} value={value} onChange={change} />;
  }

  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {control}
      {hint && <span className="hint">{hint}</span>}
      {message}
    </div>
  );
}
