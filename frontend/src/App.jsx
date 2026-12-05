import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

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

const btnStyle = { background: '#2563eb', color: 'white', border: 'none', padding: '0.7rem 1.2rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' };
const inputStyle = { display: 'block', width: '100%', padding: '0.7rem', margin: '0.4rem 0 1rem 0', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' };

function Navbar({ user, onLogout }) {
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

function BursaryDetail({ bursaries, comments, setComments, user }) {
  const { id } = useParams();
  const b = bursaries.find(x => x.id === Number(id));
  const [saved, setSaved] = useState(false);
  const [showApply, setShowApply] = useState(false);
  const [applied, setApplied] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [school, setSchool] = useState('');
  const [why, setWhy] = useState('');
  const [newComment, setNewComment] = useState('');

  if (!b) return <div style={{ padding: '2rem' }}><h1>Not found</h1><Link to="/">Back to all bursaries</Link></div>;
  const myComments = comments[b.id] || [];

  function handleApply(e) {
    e.preventDefault();
    if (!fullName || !phone || !school) { alert('Please fill in Name, Phone and School'); return; }
    setApplied(true); setShowApply(false);
  }
  function handleComment(e) {
    e.preventDefault();
    if (!newComment.trim()) return;
    const name = user ? user.name : 'Guest Student';
    setComments({ ...comments, [b.id]: [...myComments, { name, text: newComment, time: 'Just now' }] });
    setNewComment('');
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '700px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <span style={{ background: '#2563eb', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem' }}>{b.type}</span>
      <h1>{b.title}</h1>
      <p>{b.org} • {b.amount} • Deadline: <b>{b.deadline}</b></p>
      <p style={{ background: '#f0fdf4', padding: '0.6rem', borderRadius: '8px', fontSize: '0.9rem' }}>✅ Verified Listing: This bursary is from <b>{b.org}</b>. Please verify on their official website. We never charge to apply.</p>
      <h2>About this Bursary</h2><p>{b.about}</p>
      <h2>Eligibility</h2><ul>{b.eligibility.map(e => <li key={e}>{e}</li>)}</ul>
      <h2>Requirements</h2><ul>{b.requirements.map(r => <li key={r}>{r}</li>)}</ul>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem' }}>
        <button style={btnStyle} onClick={() => setShowApply(!showApply)}>{applied ? 'Applied ✓' : 'Apply Now'}</button>
        <button style={{ ...btnStyle, background: 'white', color: '#2563eb', border: '1px solid #2563eb' }} onClick={() => setSaved(!saved)}>{saved ? 'Saved ✓' : 'Save for Later'}</button>
      </div>
      {applied && <p style={{ color: 'green', marginTop: '1rem' }}>✅ Application submitted for {b.title}! We will contact {fullName} on {phone}.</p>}
      {showApply && !applied && (
        <form onSubmit={handleApply} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', marginTop: '1rem' }}>
          <h3>Apply for {b.title}</h3>
          <label>Full Name</label><input style={inputStyle} value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Your full name" />
          <label>Phone / WhatsApp</label><input style={inputStyle} value={phone} onChange={e => setPhone(e.target.value)} placeholder="0712 345 678" />
          <label>School / University</label><input style={inputStyle} value={school} onChange={e => setSchool(e.target.value)} placeholder="Your school" />
          <label>Why do you need this bursary?</label><textarea style={inputStyle} value={why} onChange={e => setWhy(e.target.value)} placeholder="I need support because..." />
          <button style={btnStyle} type="submit">Submit Application</button>
        </form>
      )}
      {saved && <p style={{ color: 'green' }}>Saved! You can find it again later.</p>}

      <div style={{ borderTop: '1px solid #ddd', marginTop: '2rem', paddingTop: '1rem' }}>
        <h2>💬 Comments ({myComments.length})</h2>
        {myComments.length === 0 && <p style={{ color: '#666' }}>No comments yet. Be the first to ask a question!</p>}
        {myComments.map((c, i) => (<div key={i} style={{ background: '#f8fafc', padding: '0.8rem', borderRadius: '8px', marginBottom: '0.5rem' }}><b>{c.name}</b> <span style={{ color: '#888', fontSize: '0.8rem' }}>• {c.time}</span><p style={{ margin: '0.3rem 0 0 0' }}>{c.text}</p></div>))}
        <form onSubmit={handleComment} style={{ marginTop: '1rem' }}>
          <input style={inputStyle} value={newComment} onChange={e => setNewComment(e.target.value)} placeholder={user ? `Comment as ${user.name}...` : 'Write a comment / question...'} />
          <button style={btnStyle} type="submit">Post Comment</button>
        </form>
      </div>
      <p style={{ marginTop: '1.5rem' }}><Link to="/">← Back to all bursaries</Link></p>
    </div>
  );
}

function CreatePost({ onCreate, user }) {
  const [title, setTitle] = useState(''); const [org, setOrg] = useState(''); const [amount, setAmount] = useState(''); const [deadline, setDeadline] = useState(''); const [about, setAbout] = useState('');
  const navigate = useNavigate();
  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !org) { alert('Please fill Title and Organization'); return; }
    onCreate({ id: Date.now(), title, org, amount: amount || 'See details', deadline: deadline || '2026-12-31', type: 'Community', about: about || 'Shared by community member.', eligibility: ['Check details'], requirements: ['Check details'] });
    alert('Post created! It is now live on Home.');
    navigate('/');
  }
  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>+ Post a New Bursary</h1>
      {!user && <p style={{ background: '#fef3c7', padding: '0.6rem', borderRadius: '8px' }}>Tip: Login first so it shows as posted by you. You can still post as Guest.</p>}
      <form onSubmit={handleSubmit}>
        <label>Bursary Title</label><input style={inputStyle} value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g HELB Bursary" />
        <label>Organization</label><input style={inputStyle} value={org} onChange={e => setOrg(e.target.value)} placeholder="e.g HELB" />
        <label>Amount</label><input style={inputStyle} value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g KES 20,000" />
        <label>Deadline</label><input style={inputStyle} type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
        <label>About</label><textarea style={inputStyle} value={about} onChange={e => setAbout(e.target.value)} placeholder="Who can apply?" />
        <button style={btnStyle} type="submit">Publish Post</button>
      </form>
    </div>
  );
}

function Profile({ user }) {
  if (!user) return <div style={{ padding: '2rem', textAlign: 'center' }}><h1>Please login to see your profile</h1><Link to="/login"><button style={btnStyle}>Login</button></Link></div>;
  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <div style={{ textAlign: 'center' }}><div style={{ width: '80px', height: '80px', background: '#2563eb', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto' }}>{user.name[0].toUpperCase()}</div><h1>{user.name}</h1><p>{user.email}</p></div>
      <div style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '1rem' }}><h3>My Profile</h3><p><b>Name:</b> {user.name}</p><p><b>Email:</b> {user.email}</p><p><b>Role:</b> Student</p><p><b>Member since:</b> 2026</p><p style={{ color: 'green' }}>✅ Account verified via backend</p></div>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}><Link to="/create"><button style={btnStyle}>+ Create Post</button></Link><Link to="/"><button style={{ ...btnStyle, background: 'white', color: '#2563eb', border: '1px solid #2563eb' }}>Browse Bursaries</button></Link></div>
    </div>
  );
}

function Register({ onLogin }) {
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

function Login({ onLogin }) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  async function handleSubmit(e) {
    e.preventDefault(); setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      const data = await res.json();
      if (!res.ok) { alert(data.message || 'Login failed'); setLoading(false); return; }
      localStorage.setItem('token', data.token); onLogin(data.user); alert(`Welcome back, ${data.user.name}!`); navigate('/');
    } catch (err) { alert('Could not reach server. Try again in 30 seconds.'); setLoading(false); }
  }
  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label>Email</label><input style={inputStyle} type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label>Password</label><input style={inputStyle} type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button style={btnStyle} type="submit" disabled={loading}>{loading ? 'Logging you in...' : 'Login'}</button>
      </form>
      <p>No account? <Link to="/register">Create one</Link></p>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } });
  const [bursaries, setBursaries] = useState(INITIAL_BURSARIES);
  const [comments, setComments] = useState({});
  function handleLogin(u) { setUser(u); localStorage.setItem('user', JSON.stringify(u)); }
  function handleLogout() { setUser(null); localStorage.removeItem('user'); localStorage.removeItem('token'); }
  function handleCreate(newPost) { setBursaries([newPost, ...bursaries]); }
  return (
    <BrowserRouter>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home bursaries={bursaries} />} />
        <Route path="/bursary/:id" element={<BursaryDetail bursaries={bursaries} comments={comments} setComments={setComments} user={user} />} />
        <Route path="/create" element={<CreatePost onCreate={handleCreate} user={user} />} />
        <Route path="/profile" element={<Profile user={user} />} />
        <Route path="/register" element={<Register onLogin={handleLogin} />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
      </Routes>
      <footer style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>© 2026 Bursary Hub - Eminence League Team 12 • Works on phone & laptop</footer>
    </BrowserRouter>
  );
}
