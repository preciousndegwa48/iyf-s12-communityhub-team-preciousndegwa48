import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { btnStyle, inputStyle } from '../styles/styles';

export default function BursaryDetail({ bursaries, comments, setComments, user }) {
  const { id } = useParams();

  const [saved, setSaved] = useState(() => localStorage.getItem('saved-' + id) === 'true');
  const [applied, setApplied] = useState(() => localStorage.getItem('applied-' + id) === 'true');
  const [showApply, setShowApply] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [school, setSchool] = useState("");
  const [why, setWhy] = useState("");

  const bursary = bursaries.find(b => b.id === Number(id));
  if (!bursary) return <div style={{ padding: '2rem' }}><h1>Not found</h1><Link to="/">Back to all bursaries</Link></div>;
  const myComments = (comments || {})[bursary.id] || [];

  function handleApply(e) {
    e.preventDefault();
    if (!fullName || !phone || !school) { alert('Please fill in Name, Phone and School'); return; }
    setApplied(true);
    localStorage.setItem('applied-' + id, 'true');
    setShowApply(false);
  }

  function handleComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    const name = user ? user.name : 'Guest Student';
    const updated = { ...comments, [bursary.id]: [...myComments, { name, text: commentText, time: 'Just now' }] };
    setComments(updated);
    localStorage.setItem('comments', JSON.stringify(updated));
    setCommentText('');
  }

  function handleSave() {
    const next = !saved;
    setSaved(next);
    localStorage.setItem('saved-' + id, String(next));
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '700px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <span style={{ background: '#2563eb', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem' }}>{bursary.type}</span>
      <h1>{bursary.title}</h1>
      <p>{bursary.org} • {bursary.amount} • Deadline: <b>{bursary.deadline}</b></p>
      <p style={{ background: '#f0fdf4', padding: '0.6rem', borderRadius: '8px', fontSize: '0.9rem' }}>✅ Verified Listing: This bursary is from <b>{bursary.org}</b>. Please verify on their official website. We never charge to apply.</p>
      <h2>About this Bursary</h2><p>{bursary.about}</p>
      <h2>Eligibility</h2><ul>{bursary.eligibility.map(e => <li key={e}>{e}</li>)}</ul>
      <h2>Requirements</h2><ul>{bursary.requirements.map(r => <li key={r}>{r}</li>)}</ul>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem' }}>
        <button style={btnStyle} onClick={() => setShowApply(!showApply)}>{applied ? 'Applied ✓' : 'Apply Now'}</button>
        <button style={{ ...btnStyle, background: 'white', color: '#2563eb', border: '1px solid #2563eb' }} onClick={handleSave}>{saved ? 'Saved ✓' : 'Save for Later'}</button>
      </div>
      {applied && <p style={{ color: 'green', marginTop: '1rem' }}>✅ Application submitted for {bursary.title}! We will contact {fullName} on {phone}.</p>}
      {showApply && !applied && (
        <form onSubmit={handleApply} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', marginTop: '1rem' }}>
          <h3>Apply for {bursary.title}</h3>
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
          <input style={inputStyle} value={commentText} onChange={e => setCommentText(e.target.value)} placeholder={user ? `Comment as ${user.name}...` : 'Write a comment / question...'} />
          <button style={btnStyle} type="submit">Post Comment</button>
        </form>
      </div>
      <p style={{ marginTop: '1.5rem' }}><Link to="/">← Back to all bursaries</Link></p>
    </div>
  );
}
