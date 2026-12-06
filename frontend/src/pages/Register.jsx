import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { btnStyle, inputStyle } from '../styles/styles';
import { API_URL } from '../data/bursaries';

export default function Register({ onLogin }) {
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  async function handleSubmit(e) {
    e.preventDefault(); setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) });
      const data = await res.json();
      if (!res.ok) { alert(data.message || 'Register failed'); setLoading(false); return; }
      localStorage.setItem('token', data.token); onLogin(data.user); alert(`Account created for ${data.user.name}!`); navigate('/');
    } catch (err) { alert('Could not reach server. Render might be waking up, try again in 30 seconds.'); setLoading(false); }
  }
  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Create Account</h1>
      <form onSubmit={handleSubmit}>
        <label>Full Name</label><input style={inputStyle} value={name} onChange={e => setName(e.target.value)} required />
        <label>Email</label><input style={inputStyle} type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label>Password</label><input style={inputStyle} type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button style={btnStyle} type="submit" disabled={loading}>{loading ? 'Creating your account... please wait, Render is waking up...' : 'Create Account'}</button>
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
