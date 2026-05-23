import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import Skeleton from '../components/Skeleton';
import Modal from '../components/Modal';
import Empty from '../components/Empty';
import { Dialysis } from '../api/services';

const empty = {
  dialysisDate: new Date().toISOString().slice(0, 10),
  hospitalName: '', preWeight: '', postWeight: '',
  preBP: '', postBP: '', fluidRemoved: '', duration: '',
  dialysisType: 'Hemodialysis', notes: ''
};

export default function DialysisPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  const load = async (query = '') => {
    setLoading(true);
    try { setItems(await Dialysis.list(query ? { q: query } : {})); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(empty); setOpen(true); };
  const openEdit = (it) => {
    setEditing(it);
    setForm({ ...it, dialysisDate: it.dialysisDate?.slice(0, 10) });
    setOpen(true);
  };
  const save = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      preWeight: Number(form.preWeight),
      postWeight: Number(form.postWeight),
      fluidRemoved: Number(form.fluidRemoved) || 0,
      duration: Number(form.duration) || 0
    };
    try {
      if (editing) await Dialysis.update(editing._id, payload);
      else await Dialysis.create(payload);
      toast.success(editing ? 'Updated' : 'Logged 🌿');
      setOpen(false); load(q);
    } catch (err) { toast.error(err?.response?.data?.message || 'Save failed'); }
  };
  const remove = async (it) => {
    if (!confirm('Delete this session?')) return;
    await Dialysis.remove(it._id);
    toast.success('Removed');
    load(q);
  };

  return (
    <>
      <PageHeader title="Dialysis log" subtitle="Each session is a step. Be gentle with yourself."
        action={<button onClick={openNew} className="btn-primary">+ New session</button>} />

      <div className="flex gap-2 mb-4">
        <input className="input" placeholder="Search hospital or notes…"
          value={q} onChange={(e) => { setQ(e.target.value); load(e.target.value); }} />
      </div>

      {loading ? <Skeleton rows={4} /> :
        items.length === 0 ? (
          <Empty icon="💧" title="No sessions yet" subtitle="Add your first dialysis log to start your journey."
            action={<button onClick={openNew} className="btn-primary">+ New session</button>} />
        ) : (
          <div className="grid gap-3">
            {items.map(it => (
              <div key={it._id} className="card flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="font-semibold">{new Date(it.dialysisDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</div>
                    {it.hospitalName && <span className="badge">{it.hospitalName}</span>}
                    <span className="badge">{it.dialysisType}</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3 text-sm">
                    <Info l="Pre weight" v={`${it.preWeight} kg`} />
                    <Info l="Post weight" v={`${it.postWeight} kg`} />
                    <Info l="Pre BP" v={it.preBP || '—'} />
                    <Info l="Post BP" v={it.postBP || '—'} />
                    <Info l="Fluid removed" v={`${it.fluidRemoved} L`} />
                    <Info l="Duration" v={`${it.duration} h`} />
                  </div>
                  {it.notes && <p className="text-sm text-gray-500 mt-3">“{it.notes}”</p>}
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <button className="btn-ghost text-sm" onClick={() => openEdit(it)}>Edit</button>
                  <button className="btn-ghost text-sm text-red-500" onClick={() => remove(it)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit session' : 'New dialysis session'}
        footer={<>
          <button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
          <button form="dform" className="btn-primary">{editing ? 'Save' : 'Add session'}</button>
        </>}>
        <form id="dform" onSubmit={save} className="grid grid-cols-2 gap-3">
          <Field label="Date"><input type="date" className="input" required value={form.dialysisDate} onChange={e => setForm({ ...form, dialysisDate: e.target.value })} /></Field>
          <Field label="Hospital"><input className="input" value={form.hospitalName} onChange={e => setForm({ ...form, hospitalName: e.target.value })} /></Field>
          <Field label="Pre weight (kg)"><input type="number" step="0.1" required className="input" value={form.preWeight} onChange={e => setForm({ ...form, preWeight: e.target.value })} /></Field>
          <Field label="Post weight (kg)"><input type="number" step="0.1" required className="input" value={form.postWeight} onChange={e => setForm({ ...form, postWeight: e.target.value })} /></Field>
          <Field label="Pre BP"><input className="input" placeholder="140/90" value={form.preBP} onChange={e => setForm({ ...form, preBP: e.target.value })} /></Field>
          <Field label="Post BP"><input className="input" placeholder="130/85" value={form.postBP} onChange={e => setForm({ ...form, postBP: e.target.value })} /></Field>
          <Field label="Fluid removed (L)"><input type="number" step="0.1" className="input" value={form.fluidRemoved} onChange={e => setForm({ ...form, fluidRemoved: e.target.value })} /></Field>
          <Field label="Duration (h)"><input type="number" step="0.1" className="input" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} /></Field>
          <Field label="Type" full>
            <select className="input" value={form.dialysisType} onChange={e => setForm({ ...form, dialysisType: e.target.value })}>
              <option>Hemodialysis</option><option>Peritoneal</option><option>Other</option>
            </select>
          </Field>
          <Field label="Notes" full><textarea rows="3" className="input" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></Field>
        </form>
      </Modal>
    </>
  );
}

const Info = ({ l, v }) => (<div><div className="text-xs text-gray-500">{l}</div><div className="font-medium">{v}</div></div>);
const Field = ({ label, children, full }) => (
  <div className={full ? 'col-span-2' : ''}>
    <label className="label">{label}</label>{children}
  </div>
);
