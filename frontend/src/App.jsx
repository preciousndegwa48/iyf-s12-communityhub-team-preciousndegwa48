import { useState } from 'react';
import { Routes, Route, Link, Navigate, useNavigate, useParams } from 'react-router-dom';

const API_URL = 'https://iyf-s12-communityhub-team.onrender.com/api';

const BURSARIES = [
  { id: 1, title: 'HELB Bursary', org: 'HELB', amount: 'KES 30,000', deadline: 'Jan 30, 2027', type: 'Bursary',
    about: 'Financial support for disadvantaged Kenyan students pursuing higher education. Covers part of tuition fees for undergraduate students in public universities and accredited tertiary institutions.',
    eligibility: ['Kenyan citizen from a low-income household', 'Enrolled or admitted to a recognized university or TVET in Kenya', 'Demonstrates financial need and maintains good academic standing'],
    requirements: ['Copy of National ID or Birth Certificate', 'Admission letter from your university or college', 'Latest academic transcript and official fee structure'] },
  { id: 2, title: 'Equity Wings to Fly', org: 'Equity Foundation', amount: 'Full Scholarship', deadline: 'Feb 15, 2027', type: 'Scholarship',
    about: 'Full scholarship for bright students from financially challenged backgrounds, covering school fees, uniform, books, transport and mentorship throughout secondary school.',
    eligibility: ['KCPE score of 350 marks and above', 'From a financially needy background', 'Has not repeated KCPE'],
    requirements: ['KCPE result slip', 'Birth Certificate', 'Letter from Chief confirming need'] },
  { id: 3, title: 'County Bursary - Nairobi', org: 'Nairobi County', amount: 'KES 15,000', deadline: 'Mar 01, 2027', type: 'Bursary',
    about: 'County bursary to support Nairobi residents in secondary school, college or university who cannot afford school fees.',
    eligibility: ['Must be a resident of Nairobi County', 'Enrolled in a recognized institution', 'Proof of financial need'],
    requirements: ['National ID / Birth Certificate', 'School fee structure', 'Letter from area Chief / MCA'] },
];

const inputStyle = { display: 'block', width: '100%', padding: '0.7rem', margin: '0.5rem 0 1rem', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' };
const btnStyle = { background: '#2563eb', color: 'white', padding: '0.8rem 1.5rem', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem' };

function Home() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Bursary and Scholarship Hub</h1>
      <p>Find bursaries and scholarships for Kenyan students. No more missing deadlines.</p>
      <div style={{ display: 'flex', gap: '1rem', margin: '1rem 0' }}>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/create">Post a Bursary</Link>
      </div>
      {BURSARIES.map((b) => (
        <div key={b.id} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
          <span>{b.type}</span>
          <h3>{b.title}</h3>
          <p>{b.org} - {b.amount} - Deadline: {b.deadline}</p>
          <Link to={`/bursary/${b.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  async function handleLogin(e) {
    e.preventDefault();
    if (!email || !password) { setMsg('Please fill in email and password'); return; }
    setMsg('Logging you in... please wait, Render is waking up...');
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) { setMsg(data.message || 'Login failed - check email/password'); return; }
      if (data.token) localStorage.setItem('token', data.token);
      if (data.user) localStorage.setItem('user', JSON.stringify(data.user));
      setMsg('Welcome back! Taking you home...');
      setTimeout(() => navigate('/'), 800);
    } catch (err) {
      setMsg('Cannot reach backend. Try again in 30 seconds - Render may be sleeping.');
    }
  }
  return (
    <div style={{ padding: '2rem', maxWidth: '450px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Login</h1><p>Login to save bursaries and apply.</p>
      <form onSubmit={handleLogin}>
        <label>Email</label><input style={inputStyle} type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Password</label><input style={inputStyle} type="password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button style={btnStyle} type="submit">Login</button>
      </form>
      {msg && <p>{msg}</p>}
      <p>Don't have an account? <Link to="/register">Register here</Link></p>
      <Link to="/">Back Home</Link>
    </div>
  );
}

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [role, setRole] = useState('Student'); const [msg, setMsg] = useState('');
  async function handleRegister(e) {
    e.preventDefault();
    if (!name || !email || !password) { setMsg('Please fill in all fields'); return; }
    setMsg('Creating your account... please wait, Render is waking up...');
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role: role.toLowerCase() })
      });
      const data = await res.json();
      if (!res.ok) { setMsg(data.message || 'Register failed. Try a different email.'); return; }
      if (data.token) localStorage.setItem('token', data.token);
      if (data.user) localStorage.setItem('user', JSON.stringify(data.user));
      setMsg(`Account created for ${name} as ${role}! Taking you home...`);
      setTimeout(() => navigate('/'), 1000);
    } catch (err) {
      setMsg('Cannot reach backend. Try again in 30 seconds - Render may be sleeping.');
    }
  }
  return (
    <div style={{ padding: '2rem', maxWidth: '450px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Register</h1><p>Create an account as Student or Provider.</p>
      <form onSubmit={handleRegister}>
        <label>Full Name</label><input style={inputStyle} type="text" placeholder="Precious Ndung'u" value={name} onChange={(e) => setName(e.target.value)} />
        <label>Email</label><input style={inputStyle} type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Password</label><input style={inputStyle} type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <label>I am a:</label><select style={inputStyle} value={role} onChange={(e) => setRole(e.target.value)}><option>Student</option><option>Provider</option></select>
        <button style={btnStyle} type="submit">Create Account</button>
      </form>
      {msg && <p style={{ color: 'green' }}>{msg}</p>}
      <p>Already have an account? <Link to="/login">Login here</Link></p>
      <Link to="/">Back Home</Link>
    </div>
  );
}

function BursaryDetail() {
  const { id } = useParams();
  const b = BURSARIES.find((x) => x.id === Number(id));
  const [saved, setSaved] = useState(false);
  if (!b) return (<div style={{ padding: '2rem' }}><h1>Not found</h1><Link to="/">Back to all bursaries</Link></div>);
  return (
    <div style={{ padding: '2rem', maxWidth: '700px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <span style={{ background: '#2563eb', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem' }}>{b.type}</span>
      <h1>{b.title}</h1>
      <p>{b.org} • {b.amount} • Deadline: <b>{b.deadline}</b></p>
      <h2>About this Bursary</h2><p>{b.about}</p>
      <h2>Eligibility</h2><ul>{b.eligibility.map((e) => <li key={e}>{e}</li>)}</ul>
      <h2>Requirements</h2><ul>{b.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
        <button style={btnStyle} onClick={() => alert('Application started for ' + b.title)}>Apply Now</button>
        <button style={{ ...btnStyle, background: 'white', color: '#2563eb', border: '1px solid #2563eb' }} onClick={() => setSaved(!saved)}>{saved ? 'Saved ✓' : 'Save for Later'}</button>
      </div>
      {saved && <p style={{ color: 'green' }}>Saved! You can find it again later.</p>}
      <p style={{ marginTop: '1.5rem' }}><Link to="/">← Back to all bursaries</Link></p>
    </div>
  );
}

function Create() {
  return (<div style={{ padding: '2rem' }}><h1>Post a Bursary</h1><p>Only logged-in users can post.</p><Link to="/">Back Home</Link></div>);
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/bursary/:id" element={<BursaryDetail />} />
      <Route path="/create" element={<Create />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
