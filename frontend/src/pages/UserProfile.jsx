import { useEffect, useState } from 'react';
import { postsAPI, usersAPI } from '../services/api';

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [postsError, setPostsError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;

    usersAPI
      .getMe()
      .then((profile) => {
        if (active) setUser(profile);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    postsAPI
      .getAll()
      .then((userPosts) => {
        if (active) setPosts(userPosts);
      })
      .catch((requestError) => {
        if (active) setPostsError(requestError.message);
      });

    return () => {
      active = false;
    };
  }, []);

  const change = (event) => {
    setUser({ ...user, [event.target.name]: event.target.value });
  };

  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const updated = await usersAPI.updateMe({
        school: user.school,
        level: user.level,
        county: user.county,
        lookingFor: user.lookingFor,
      });
      setUser(updated);
      setNotice('Profile saved.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading profile...</p>;
  if (error && !user) return <p role="alert">{error}. Please log in and try again.</p>;
  if (!user) return <p>Please log in to view your profile.</p>;

  const myPosts = posts.filter((post) => post.author === user.name);

  return (
    <section>
      <h2>Profile: {user.name}</h2>
      <p>{user.email}</p>
      {error && <p role="alert">{error}</p>}
      {notice && <p role="status">{notice}</p>}
      <form onSubmit={save}>
        {['school', 'level', 'county', 'lookingFor'].map((field) => (
          <div key={field}>
            <label htmlFor={field}>{field}</label>
            <input
              id={field}
              name={field}
              value={user[field] || ''}
              onChange={change}
            />
          </div>
        ))}
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
      <h3>My Bursary Posts ({myPosts.length})</h3>
      {postsError ? (
        <p role="alert">Could not load posts: {postsError}</p>
      ) : (
        myPosts.map((post) => (
          <p key={post._id || post.id}>
            {post.title} - {post.deadline || 'TBA'}
          </p>
        ))
      )}
    </section>
  );
}
