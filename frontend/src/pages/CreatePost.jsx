import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postsAPI } from '../services/api';
export default function CreatePost() {
  const [form, setForm] = useState({ title: '', organisation: '', amount: '', eligibility: '', deadline: '', documents: '', applyLink: '', county: '', level: '', excerpt: '', body: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => { e.preventDefault(); setError(''); try { await postsAPI.create(form); navigate('/posts'); } catch (err) { setError(err.message); } };
  const field = (name, label, type = 'text') => (<><label htmlFor={name}>{label}</label><input id={name} name={name} type={type} value={form[name]} onChange={change} required={['title', 'organisation'].includes(name)} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} /></>);
  return (
    <div>
      <h2>Post a Bursary / Scholarship</h2>
      <p>No online application, no document upload, no payment — just information + official link.</p>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={submit}>
        {field('title', 'Title')}{field('organisation', 'Organisation Offering It')}{field('amount', 'Amount / What It Covers')}{field('eligibility', 'Who Can Apply (Eligibility)')}{field('deadline', 'Deadline', 'date')}{field('documents', 'Required Documents List')}{field('applyLink', 'Official Link / Where to Apply')}{field('county', 'County')}{field('level', 'Level (Form 1-4 / College / University)')}{field('excerpt', 'Short Summary')}
        <label htmlFor="body">Full Details</label><textarea id="body" name="body" value={form.body} onChange={change} style={{ width: '100%', padding: '8px', marginBottom: '10px' }} />
        <button type="submit">Post Bursary</button>
      </form>
    </div>
  );
    }
