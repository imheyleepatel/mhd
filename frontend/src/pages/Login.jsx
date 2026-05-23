import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from '../components/AuthShell';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back 🌿');
      nav('/');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Login failed');
    } finally { setBusy(false); }
  };

  return (
    <AuthShell title="Welcome back"
      footer={<>New here? <Link to="/signup" className="text-mint-600 font-medium">Create an account</Link></>}>
      <p className="text-gray-500 mb-6 text-sm">Sign in to continue your care journey.</p>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        </div>
        <div className="flex justify-end">
          <Link to="/forgot" className="text-sm text-mint-600">Forgot password?</Link>
        </div>
        <button disabled={busy} className="btn-primary w-full">{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </AuthShell>
  );
}
