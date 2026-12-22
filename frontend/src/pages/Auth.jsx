import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Auth({ mode = 'login' }) {
  const isRegister = mode === 'register'; const { login, register } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setError(''); setBusy(true); try { if (isRegister) await register(form); else await login({ email: form.email, password: form.password }); navigate('/'); } catch (err) { setError(err.response?.data?.message || 'Something went wrong'); } finally { setBusy(false); } };
  return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}><span className="eyebrow">NORTHSTAR ACCOUNT</span><h1>{isRegister ? 'Create account' : 'Welcome back'}</h1><p>{isRegister ? 'Join us and discover your next favourite.' : 'Sign in to continue shopping.'}</p>{isRegister && <label>Full name<input name="name" value={form.name} onChange={change} required minLength="2"/></label>}<label>Email address<input type="email" name="email" value={form.email} onChange={change} required/></label><label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength="8"/></label>{error && <p className="form-error">{error}</p>}<button className="primary-button" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}</button><p className="auth-switch">{isRegister ? 'Already have an account?' : 'New to Northstar?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create account'}</Link></p></form></main>;
}
