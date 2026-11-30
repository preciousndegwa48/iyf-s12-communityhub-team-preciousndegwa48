export default function Avatar({ name, size = 40 }) {
  const initial = name ? name.charAt(0).toUpperCase() : '?';
  return <div aria-label={`Avatar for ${name}`} style={{ width: size, height: size, 
    borderRadius: '50%', 
    background: '#2563eb', 
    color: 'white', display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    fontWeight: 'bold' }}>{initial}
  </div>;
}
