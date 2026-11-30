export default function Card({ title, children }) {
  return<div style={{ background: 'white', 
    borderRadius: '10px', 
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)', 
    padding: '16px', marginBottom: '12px' }}
    >
      {title && <h3>{title}</h3>}
      <div>{children}</div></div>;
}
