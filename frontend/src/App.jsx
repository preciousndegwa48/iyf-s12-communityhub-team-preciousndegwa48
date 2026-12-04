import { Routes, Route, NavLink, Link, useNavigate } from "react-router-dom";
import Layout from './components/Layout/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import {useAuth } from './context/AuthContext.jsx';
import Home from './pages/Home.jsx';
import Posts from './pages/Posts.jsx';
import PostDetail from './pages/PostDetail.jsx';
import CreatePost from './pages/CreatePost.jsx';
import About from './pages/About.jsx';
import UserProfile from './pages/UserProfile.jsx';
import Login from './pages/Login.jsx';
import NotFound from './pages/NotFound.jsx';
export default function App() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <Layout>
      <nav style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginBottom: '15px' }}>
        <NavLink to="/" style= {({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>Home</NavLink>
        <NavLink to="/posts">Bursaries</NavLink>
        <NavLink to="/create">Post Bursary</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        {user ? (
      <span>
        <span>Hi, {user.name}!</span>
        <button onClick={() => { logout(); navigate('/'); }}>Logout</button>
      </span>
      
        ) : ( 
      <Link to="/login">Login /Register</Link>
      )}
    </nav>
    <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/posts" element={<Posts />} />
  <Route path="/post/:postId" element={<PostDetail />} />
  <Route path="/create" element={<ProtectedRoute><CreatePost /></ProtectedRoute>} />
  <Route path="/about" element={<About />} />
  <Route path="/profile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
  <Route path="/login" element={<Login />} />
  <Route path="*" element={<NotFound />} />
  </Routes>
  </Layout>
  );
}
