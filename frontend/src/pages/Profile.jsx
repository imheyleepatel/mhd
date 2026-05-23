import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import Skeleton from '../components/Skeleton';
import { Profile } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const STAGES = ['', '1', '2', '3', '4', '5', 'Dialysis', 'Transplant'];
const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api$/, '');

export default function ProfilePage() {
  const { user, setUser, logout } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState(null);
  useEffect(() => {
    if (user) setForm({
      name: user.name || '',
      ckdStage: user.ckdStage || '',
      emergencyContact: user.emergencyContact || { name: '', phone: '', relation: '' }
    });
  }, [user]);

  if (!form) return <Skeleton rows={3} />;

  const save = async (e) => {
    e.preventDefault();
    try { const { user: u } = await Profile.update(form); setUser(u); toast.success('Saved 🌿'); }
    catch { toast.error('Save failed'); }
  };
  const onPhoto = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    try { const { user: u } = await Profile.uploadPhoto(file); setUser(u); toast.success('Photo updated'); }
    catch { toast.error('Upload failed'); }
  };

  return (
    <>
      <PageHeader title="Your profile" subtitle="Keep your details close, just in case." />
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card flex flex-col items-center text-center">
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-mint-200 to-aqua-200 grid place-items-center overflow-hidden text-3xl">
            {user?.photo ? <img src={`${API_BASE}${user.photo}`} alt="" className="w-full h-full object-cover" /> : '🌿'}
          </div>
          <div className="font-semibold mt-3">{user?.name}</div>
          <div className="text-sm text-gray-500">{user?.email}</div>
          <label className="btn-ghost text-sm mt-4 cursor-pointer">
            Upload photo
            <input type="file" accept="image/*" className="hidden" onChange={onPhoto} />
          </label>
          <button onClick={() => { logout(); nav('/login'); }} className="btn-ghost text-sm text-red-500 mt-2">Log out</button>
        </div>

        <form onSubmit={save} className="card md:col-span-2 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Name</label>
              <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
            <div><label className="label">CKD stage</label>
              <select className="input" value={form.ckdStage} onChange={e => setForm({ ...form, ckdStage: e.target.value })}>
                {STAGES.map(s => <option key={s} value={s}>{s || 'Not set'}</option>)}
              </select></div>
          </div>
          <div>
            <div className="label">Emergency contact</div>
            <div className="grid grid-cols-3 gap-2">
              <input className="input" placeholder="Name" value={form.emergencyContact.name}
                onChange={e => setForm({ ...form, emergencyContact: { ...form.emergencyContact, name: e.target.value } })} />
              <input className="input" placeholder="Phone" value={form.emergencyContact.phone}
                onChange={e => setForm({ ...form, emergencyContact: { ...form.emergencyContact, phone: e.target.value } })} />
              <input className="input" placeholder="Relation" value={form.emergencyContact.relation}
                onChange={e => setForm({ ...form, emergencyContact: { ...form.emergencyContact, relation: e.target.value } })} />
            </div>
          </div>
          <button className="btn-primary">Save changes</button>
        </form>
      </div>
    </>
  );
}
