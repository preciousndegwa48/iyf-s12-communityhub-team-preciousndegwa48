export default function Input({ label, error, type = 'text', placeholder, value, onChange, onBlur, name, required = false }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      {label && <label htmlFor={name} style={{ display: 'block', fontWeight: 'bold' }}>{label}{required && <span style={{ color: 'red' }}>*</span>}</label>}
      <input type={type} id={name} name={name} value={value} onChange={onChange} onBlur={onBlur} placeholder={placeholder} style={{ width: '100%', padding: '8px', border: error ? '1px solid red' : '1px solid #ccc', borderRadius: '6px' }} />
      {error && <p style={{ color: 'red', fontSize: '13px' }}>{error}</p>}
    </div>
  );
}
