export default function Button({ children, variant = 'primary', size = 'medium', loading = false, disabled = false, fullWidth = false, onClick, type = 'button' }) {
  const sizes = { small: "px-3 py-1 text-sm", medium: "px-4 py-2", large: "px-6 py-3 text-lg" };
  const variants = { primary: "bg-blue-600 text-white hover:bg-blue-700", secondary: "bg-gray-200 text-gray-800", outline: "border-2 border-blue-600 text-blue-600", danger: "bg-red-500 text-white", ghost: "text-gray-600 hover:bg-gray-100" };
  return <button type={type} onClick={onClick} disabled={disabled || loading} style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', background: variant === 'primary' ? '#2563eb' : variant === 'danger' ? '#ef4444' : '#e5e7eb', color: variant === 'primary' || variant === 'danger' ? 'white' : '#111', width: fullWidth ? '100%' : 'auto' }}>{loading ? 'Loading...' : children}</button>;
}
