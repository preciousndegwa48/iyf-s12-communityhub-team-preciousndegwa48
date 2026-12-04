import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { postsAPI } from '../services/api';
import LoadingSpinner from '../components/shared/LoadingSpinner.jsx';
import ErrorMessage from '../components/shared/ErrorMessage.jsx';
export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [county, setCounty] = useState('');
  const [level, setLevel] = useState('');
  const load = () => {
    setLoading(true); setError('');
    postsAPI.getAll({ search, county, level, sort: 'deadline' }).then(setPosts).catch((e) => setError(e.message)).finally(() => setLoading(false));
  };
  useEffect(load, []);
  const like = async (id) => { await postsAPI.like(id); load(); };
  const del = async (id) => { if (confirm('Delete this bursary?')) { await postsAPI.delete(id); load(); } };
  return (
    <div>
      <h2>All Bursaries & Scholarships</h2>
      <label htmlFor="search">Search</label><input id="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search bursaries..." style={{ width: '100%', padding: '8px' }} />
      <label htmlFor="county">County</label><input id="county" value={county} onChange={e => setCounty(e.target.value)} placeholder="e.g. Uasin Gishu" style={{ width: '100%', padding: '8px' }} />
      <label htmlFor="level">Level</label><input id="level" value={level} onChange={e => setLevel(e.target.value)} placeholder="e.g. Form 3 / University" style={{ width: '100%', padding: '8px' }} />
      <button onClick={load} style={{ margin: '10px 0' }}>Search / Filter</button>
      {loading && <LoadingSpinner text="Loading bursaries..." />}
      {error && <ErrorMessage message={error} onRetry={load} />}
      {!loading && posts.map(p => (
        <article key={p._id} style={{ border: '1px solid #ddd', padding: '12px', marginBottom: '10px', borderRadius: '8px', background: 'white' }}>
          <h3><Link to={`/posts/${p._id}`}>{p.title}</Link></h3>
          <p><strong>{p.organisation}</strong> | {p.amount || 'Amount TBA'} | Deadline: {p.deadline || 'TBA'} | County: {p.county || 'All'}</p>
          <p>{p.excerpt || p.body}</p>
          <button onClick={() => like(p._id)}>❤️ {p.likes || 0} Like</button>
          <button onClick={() => del(p._id)} style={{ marginLeft: '10px', background: '#ef4444' }}>Delete</button>
        </article>
      ))}
      {!loading && posts.length === 0 && <p>No bursaries found. Try clearing filters.</p>}
    </div>
  );
}
