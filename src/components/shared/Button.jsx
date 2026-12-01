export default function Button({ children, variant = 'primary', loading = false, disabled = false, fullWidth = false, onClick, type = 'button' }) {
  return <button type={type} onClick={onClick} disabled={disabled || loading} style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', background: variant === 'primary' ? '#2563eb' : variant === 'danger' ? '#ef4444' : '#e5e7eb', color: variant === 'primary' || variant === 'danger' ? 'white' : '#111', width: fullWidth ? '100%' : 'auto' }}>{loading ? 'Loading...' : children}</button>;
}
