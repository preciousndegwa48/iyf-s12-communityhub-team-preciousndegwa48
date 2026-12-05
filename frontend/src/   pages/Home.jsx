import { useState } from 'react';
import { Link } from 'react-router-dom';
import { btnStyle, inputStyle } from '../styles/styles';

export default function Home({ bursaries }) {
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
