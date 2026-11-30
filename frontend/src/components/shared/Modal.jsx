export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return <div style={{ position: 'fixed', inset: 0, 
    background: 'rgba(0,0,0,0.5)', display: 'flex', 
    alignItems: 'center', justifyContent: 'center', 
    zIndex: 100 }}>
      <div style={{ background: 'white', 
    padding: '20px', borderRadius: '10px', width: '90%', 
    maxWidth: '400px' }}>
        <h3>{title}</h3>{children}
    <button onClick={onClose}>Close</button>
    </div>
  </div>;
}
