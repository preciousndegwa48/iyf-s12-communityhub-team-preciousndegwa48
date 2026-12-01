import { useState, useEffect } from 'react';
import { useFetch } from '../hooks/useFetch.js';
export default function ApiSearch() {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const { data: users, loading } = useFetch('https://jsonplaceholder.typicode.com/users');
  useEffect(() => { const timer = setTimeout(() => setDebounced(query), 500); return () => clearTimeout(timer); }, [query]);
  const filtered = users ? users.filter(u => u.name.toLowerCase().includes(debounced.toLowerCase())) : [];
  return <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}><h3>Day 2: API Search (Users)</h3><label htmlFor="user-search">Search users</label><input id="user-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Type a name..." style={{ width: '100%', padding: '8px' }} />{loading && <p>Loading users...</p>}{!loading && filtered.map(u => <p key={u.id}>{u.name} - {u.email}</p>)}{!loading && debounced && filtered.length === 0 && <p>No users found.</p>}</div>;
}
