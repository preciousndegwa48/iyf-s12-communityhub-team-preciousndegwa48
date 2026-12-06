import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { btnStyle, inputStyle } from '../styles/styles';

export default function CreatePost({ onCreate, user }) {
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
