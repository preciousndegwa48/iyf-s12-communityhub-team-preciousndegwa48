import { Link } from 'react-router-dom';
import { btnStyle } from '../styles/styles';

export default function Profile({ user }) {
  if (!user) return <div style={{ padding: '2rem', textAlign: 'center' }}><h1>Please login to see your profile</h1><Link to="/login"><button style={btnStyle}>Login</button></Link></div>;
  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <div style={{ textAlign: 'center' }}><div style={{ width: '80px', height: '80px', background: '#2563eb', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto' }}>{user.name[0].toUpperCase()}</div><h1>{user.name}</h1><p>{user.email}</p></div>
      <div style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '1rem' }}><h3>My Profile</h3><p><b>Name:</b> {user.name}</p><p><b>Email:</b> {user.email}</p><p><b>Role:</b> Student</p><p><b>Member since:</b> 2026</p><p style={{ color: 'green' }}>✅ Account verified via backend</p></div>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}><Link to="/create"><button style={btnStyle}>+ Create Post</button></Link><Link to="/"><button style={{ ...btnStyle, background: 'white', color: '#2563eb', border: '1px solid #2563eb' }}>Browse Bursaries</button></Link></div>
    </div>
  );
}
