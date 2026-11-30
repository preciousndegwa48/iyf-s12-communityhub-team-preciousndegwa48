export default function ErrorMessage({ message, onRetry }) {
  return <div style={{ background: '#fee2e2', 
    padding: '15px', 
    borderRadius: '8px', 
    textAlign: 'center' }}>
      <p>⚠️ {message}</p>{onRetry && <button onClick={onRetry}>Try Again</button>}</div>;
}
