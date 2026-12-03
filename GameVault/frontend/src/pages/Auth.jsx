import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Gamepad2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Auth({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(''); setBusy(true);
    try { isRegister ? await register(form) : await login(form.email, form.password); navigate('/'); }
    catch (err) { setError(err.response?.data?.message || 'Something went wrong'); }
    finally { setBusy(false); }
  };
  return <div className="auth-layout"><div className="auth-art"><Gamepad2 size={64}/><h2>Enter your<br/><span>gaming universe.</span></h2><p>One home for every game you play, love and want to explore.</p></div>
    <form className="auth-card" onSubmit={submit}><div className="eyebrow">{isRegister ? 'CREATE YOUR ACCOUNT' : 'WELCOME BACK'}</div><h1>{isRegister ? 'Join the vault.' : 'Good to see you.'}</h1><p className="muted">{isRegister ? 'Start building your personal gaming library.' : 'Log in to continue your collection.'}</p>
      {isRegister && <label>Display name<input name="name" value={form.name} onChange={change} required maxLength="60" placeholder="Your gamer name"/></label>}
      <label>Email address<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={change} required minLength="8" placeholder="At least 8 characters"/></label>
      {error && <div className="notice error">{error}</div>}<button className="button full" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}</button>
      <p className="auth-switch">{isRegister ? 'Already have an account?' : 'New to GameVault?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}</Link></p>
    </form></div>;
}
