import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BursaryDetail from './pages/BursaryDetail';
import CreatePost from './pages/CreatePost';
import Profile from './pages/Profile';
import Register from './pages/Register';
import Login from './pages/Login';
import { INITIAL_BURSARIES } from './data/bursaries';

export default function App() {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } });
  const [bursaries, setBursaries] = useState(() => { try { return JSON.parse(localStorage.getItem('bursaries')) || INITIAL_BURSARIES; } catch { return INITIAL_BURSARIES; } });
  const [comments, setComments] = useState(() => { try { return JSON.parse(localStorage.getItem('comments')) || {}; } catch { return {}; } });
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem('saved')) || {}; } catch { return {}; } });
  
  function handleLogin(userData) { setUser(userData); localStorage.setItem('user', JSON.stringify(userData)); }
  function handleLogout() { setUser(null); localStorage.removeItem('user'); }
  function handleCreate(newPost) { const updated = [newPost, ...bursaries]; setBursaries(updated); localStorage.setItem('bursaries', JSON.stringify(updated)); }
  function handleAddComment(bursaryId, text) {
    const updated = { ...comments, [bursaryId]: [...(comments[bursaryId] || []), text] });
    setComments(updated);
    localStorage.setItem('comments', JSON.stringify(updated));
  }
  function handleToggleSave(id) {
    const updated = saved.includes(id) ? saved.filter(s => s !== id) : [...saved, id];
    setSaved(updated);
     localStorage.setItem('saved', JSON.stringify(updated));
  }
  return (
    <>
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
    </>
  );
}
