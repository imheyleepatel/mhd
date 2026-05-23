import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from '../components/AuthShell';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Welcome to your diary 🌸');
      nav('/');
    } catch (err) { toast.error(err?.response?.data?.message || 'Signup failed'); }
    finally { setBusy(false); }
  };
  return (
    <AuthShell title="Create your account" quote="Small progress matters."
      footer={<>Already have an account? <Link to="/login" className="text-mint-600 font-medium">Sign in</Link></>}>
      <p className="text-gray-500 mb-6 text-sm">A gentle place to keep your health story.</p>
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label">Name</label>
          <input className="input" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
        <div><label className="label">Email</label>
          <input className="input" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
        <div><label className="label">Password</label>
          <input className="input" type="password" minLength={6} required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></div>
        <button disabled={busy} className="btn-primary w-full">{busy ? 'Creating…' : 'Create account'}</button>
      </form>
    </AuthShell>
  );
}
