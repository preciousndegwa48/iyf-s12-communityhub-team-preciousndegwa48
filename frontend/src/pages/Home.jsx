import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { postsAPI } from '../services/api';
import Timer from '../components/Timer.jsx';
import Tabs from '../components/Tabs.jsx';
export default function Home() {
  const [posts, setPosts] = useState([]);
  useEffect(() => { postsAPI.getAll({ sort: 'deadline' }).then(setPosts).catch(() => {}); }, []);
  return (
    <div>
      <h2>Welcome to Bursary & Scholarship Hub</h2>
      <p>One place for students in Kenya to find bursaries & scholarships — deadlines, eligibility, how to apply.</p>
      <h3>Deadline Soon</h3>
      {posts.length === 0 && <p>No bursaries yet. Be the first to post one!</p>}
      {posts.slice(0, 3).map(p => <div key={p._id}><Link to={`/posts/${p._id}`}>{p.title}</Link> - {p.organisation} | Deadline: {p.deadline || 'TBA'}</div>)}
      <br /><Link to="/posts">View All Bursaries →</Link>
      <Timer /><Tabs />
    </div>
  );
    }
