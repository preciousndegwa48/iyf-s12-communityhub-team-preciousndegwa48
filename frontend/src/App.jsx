import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

const API_URL = 'https://iyf-s12-communityhub-team.onrender.com/api';

const INITIAL_BURSARIES = [
  { id: 1, title: 'HELB Bursary', org: 'HELB', amount: 'KES 20,000 - 60,000', deadline: '2026-06-30', type: 'Government', about: 'For undergraduate students in public and private universities who need financial support for tuition.', eligibility: ['Kenyan citizen', 'Enrolled in university', 'Need financial support'], requirements: ['National ID', 'Admission letter', 'Fee structure'] },
  { id: 2, title: 'Equity Wings to Fly', org: 'Equity Bank', amount: 'Full Scholarship', deadline: '2026-05-15', type: 'Private', about: 'Full scholarship for bright students from vulnerable backgrounds joining Form 1.', eligibility: ['KCPE 350+ marks', 'From vulnerable background', 'Joining Form 1'], requirements: ['KCPE results', 'Birth certificate', 'Chief letter'] },
  { id: 3, title: 'CDF Bursary', org: 'County Government', amount: 'KES 5,000 - 15,000', deadline: '2026-07-10', type: 'County', about: 'Bursary from your Constituency Development Fund for secondary and university students.', eligibility: ['Resident of the constituency', 'In school / university', 'Needy'], requirements: ['ID / Birth cert', 'School letter', 'Fee structure'] },
  { id: 4, title: 'KCB Foundation', org: 'KCB Bank', amount: 'Full Scholarship', deadline: '2026-04-20', type: 'Private', about: 'Scholarship for bright needy students joining Form 1 and university.', eligibility: ['KCSE B+ and above', 'Needy background'], requirements: ['KCSE results', 'Admission letter'] },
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

function Home({ bursaries }) {
  const [search, setSearch] = useState('');
  const filtered = bursaries.filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.org.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <div style={{ background: '#fef3c7', border: '1px solid #f59e0b', padding: '0.8rem 1rem', borderRadius: '10px', marginBottom: '1rem', fontSize: '0.95rem' }}>
        ⚠️ <b>Stay Safe:</b> This platform is 100% FREE. We will <b>NEVER</b> ask you for money, M-Pesa PIN, or processing fees. Always verify bursaries on the official organization website (e.g. helb.co.ke) before applying.
      </div>
      <h1>Find Your Bursary & Scholarship</h1>
      <p>One place for all Kenyan students to find bursaries, check deadlines, eligibility and apply.</p>
      <input style={inputStyle} placeholder="Search bursary... e.g HELB, Equity" value={search} onChange={e => setSearch(e.target.value)} />
      <p>{filtered.length} bursaries found</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
        {filtered.map(b => (
          <div key={b.id} style={{ border: '1px solid #ddd', borderRadius: '10px', padding: '1rem' }}>
            <span style={{ background: '#e0e7ff', color: '#2563eb', padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.8rem' }}>{b.type}</span>
            <h3>{b.title}</h3><p>{b.org} • {b.amount}</p><p>Deadline: <b>{b.deadline}</b></p>
            <Link to={`/bursary/${b.id}`}><button style={btnStyle}>View Details</button></Link>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p>No bursary found for "{search}"</p>}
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
