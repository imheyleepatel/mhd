import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from '../components/AuthShell';
import { Auth } from '../api/services';
export default function Forgot() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    try { await Auth.forgot({ email }); setSent(true); toast.success('Check your inbox.'); }
    catch { toast.error('Try again in a moment.'); }
  };
  return (
    <AuthShell title="Forgot password" quote="Take it slow and breathe."
      footer={<Link to="/login" className="text-mint-600">Back to sign in</Link>}>
      {sent ? (
        <div className="card bg-mint-50 text-mint-700">
          If an account exists for <b>{email}</b>, we’ve sent reset instructions.
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <p className="text-gray-500 text-sm">Enter your email and we’ll send a reset link.</p>
          <div><label className="label">Email</label>
            <input className="input" type="email" required value={email} onChange={e => setEmail(e.target.value)} /></div>
          <button className="btn-primary w-full">Send reset link</button>
        </form>
      )}
    </AuthShell>
  );
}
