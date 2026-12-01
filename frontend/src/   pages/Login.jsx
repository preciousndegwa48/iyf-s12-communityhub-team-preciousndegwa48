import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', school: '', level: '', county: '', lookingFor: '' });
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setError('');
    try {
      if (isRegister) await register(form);
      else await login({ email: form.email, password: form.password });
      navigate('/');
    } catch (err) { setError(err.message); }
  };
  const input = (name, label, type = 'text') => (
    <>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={form[name]} onChange={change} required={['name', 'email', 'password'].includes(name) && isRegister ? true : ['email', 'password'].includes(name)} style={{ display: 'block', padding: '8px', margin: '8px 0', width: '100%' }} />
    </>
  );
  return (
    <div>
      <h2>{isRegister ? 'Register' : 'Login'} - Bursary Hub</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={submit}>
        {isRegister && <>{input('name', 'Full Name')}{input('school', 'School / Institution')}{input('level', 'Level (Form 1-4 / College / University)')}{input('county', 'County')}{input('lookingFor', 'What support are you looking for?')}</>}
        {input('email', 'Email', 'email')}
        {input('password', 'Password', 'password')}
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      </form>
      <button onClick={() => setIsRegister(!isRegister)} style={{ marginTop: '10px' }}>{isRegister ? 'Already have account? Login' : 'No account? Register'}</button>
    </div>
  );
}
