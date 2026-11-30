import { useState } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import LoadingSpinner from '../components/shared/LoadingSpinner.jsx';
export default function UserProfile() {
  const [tab, setTab] = useState(0);
  const { data: user, loading: lu } = useFetch('https://jsonplaceholder.typicode.com/users/1');
  const { data: posts, loading: lp } = useFetch('https://jsonplaceholder.typicode.com/posts?userId=1');
  const { data: todos, loading: lt } = useFetch('https://jsonplaceholder.typicode.com/todos?userId=1');
  if (lu) return <LoadingSpinner text="Loading profile..." />;
  if (!user) return <p>No user found.</p>;
  return <div><h2>User Profile: {user.name}</h2><p>{user.email} | {user.phone} | {user.company?.name}</p><div style={{ display: 'flex', gap: '10px' }}><button onClick={() => setTab(0)}>Info</button><button onClick={() => setTab(1)}>Posts ({posts?.length || 0})</button><button onClick={() => setTab(2)}>Todos ({todos?.length || 0})</button></div>{tab === 0 && <div><p><strong>Username:</strong> {user.username}</p><p><strong>Website:</strong> {user.website}</p><p><strong>City:</strong> {user.address?.city}</p></div>}{tab === 1 && (lp ? <LoadingSpinner /> : posts.slice(0, 5).map(p => <div key={p.id}><strong>{p.title}</strong><p>{p.body.slice(0, 80)}...</p></div>))}{tab === 2 && (lt ? <LoadingSpinner /> : todos.slice(0, 5).map(t => <p key={t.id}>{t.completed ? '✅' : '⬜'} {t.title}</p>))}</div>;
}
