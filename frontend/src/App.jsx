import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';

const BURSARIES = [
  { id: 1, title: 'HELB Bursary', org: 'HELB', amount: 'KES 30,000', deadline: 'Jan 30, 2027', type: 'Bursary' },
  { id: 2, title: 'Equity Wings to Fly', org: 'Equity Foundation', amount: 'Full Scholarship', deadline: 'Feb 15, 2027', type: 'Scholarship' },
  { id: 3, title: 'County Bursary - Nairobi', org: 'Nairobi County', amount: 'KES 15,000', deadline: 'Mar 01, 2027', type: 'Bursary' },
];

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
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Login</h1>
      <p>Login to save bursaries and apply.</p>
      <Link to="/">Back Home</Link>
    </div>
  );
}

function Register() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Register</h1>
      <p>Create an account as Student or Provider.</p>
      <Link to="/">Back Home</Link>
    </div>
  );
}

function BursaryDetail() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Bursary Details</h1>
      <p>Eligibility, requirements and how to apply will show here.</p>
      <Link to="/">Back to all bursaries</Link>
    </div>
  );
}

function Create() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Post a Bursary</h1>
      <p>Only logged-in users can post.</p>
      <Link to="/">Back Home</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/bursary/:id" element={<BursaryDetail />} />
        <Route path="/create" element={<Create />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
