import { Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  return (
    <nav style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', padding: '1rem 2rem', background: '#2563eb', color: 'white' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.2rem' }}>🎓 Bursary Hub</Link>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/create" style={{ color: 'white', textDecoration: 'none' }}>+ Post Bursary</Link>
        {user ? (<><Link to="/profile" style={{ color: 'white', textDecoration: 'none' }}>My Profile</Link><span>Hi, {user.name} 👋</span><button onClick={onLogout} style={{ background: 'white', color: '#2563eb', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '6px', cursor: 'pointer' }}>Logout</button></>) : (<><Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link><Link to="/register" style={{ background: 'white', color: '#2563eb', padding: '0.4rem 0.8rem', borderRadius: '6px', textDecoration: 'none' }}>Register</Link></>)}
      </div>
    </nav>
  );
}
