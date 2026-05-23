import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import Skeleton from '../components/Skeleton';
import Empty from '../components/Empty';
import Modal from '../components/Modal';
import { Medications } from '../api/services';

const TIMINGS = ['Morning', 'Noon', 'Evening', 'Night'];
const empty = { name: '', dosage: '', timings: [], reminderTime: '', notes: '' };

export default function MedicationsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);

  const load = async () => { setLoading(true); try { setItems(await Medications.list()); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const toggleT = (t) => setForm(f => ({ ...f, timings: f.timings.includes(t) ? f.timings.filter(x => x !== t) : [...f.timings, t] }));
  const openNew = () => { setEditing(null); setForm(empty); setOpen(true); };
  const openEdit = (it) => { setEditing(it); setForm({ ...empty, ...it }); setOpen(true); };

  const save = async (e) => {
    e.preventDefault();
    try {
      if (editing) await Medications.update(editing._id, form);
      else await Medications.create(form);
      toast.success('Saved 💊'); setOpen(false); load();
    } catch (err) { toast.error(err?.response?.data?.message || 'Save failed'); }
  };
  const remove = async (it) => {
    if (!confirm(`Remove ${it.name}?`)) return;
    await Medications.remove(it._id); toast.success('Removed'); load();
  };

  return (
    <>
      <PageHeader title="Medication tracker" subtitle="A small reminder for every dose."
        action={<button className="btn-primary" onClick={openNew}>+ Add medicine</button>} />

      {loading ? <Skeleton rows={3} /> :
        items.length === 0 ? <Empty icon="💊" title="No medications yet" subtitle="Add your first medicine to keep track." action={<button onClick={openNew} className="btn-primary">+ Add</button>} /> :
          <div className="grid md:grid-cols-2 gap-3">
            {items.map(m => (
              <div key={m._id} className="card">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <div className="font-semibold">{m.name}</div>
                    <div className="text-sm text-gray-500">{m.dosage}</div>
                  </div>
                  <div className="flex gap-1">
                    <button className="btn-ghost text-sm" onClick={() => openEdit(m)}>Edit</button>
                    <button className="btn-ghost text-sm text-red-500" onClick={() => remove(m)}>×</button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {m.timings?.map(t => <span key={t} className="badge">{t}</span>)}
                  {m.reminderTime && <span className="badge">⏰ {m.reminderTime}</span>}
                </div>
                {m.notes && <p className="text-sm text-gray-500 mt-2">{m.notes}</p>}
              </div>
            ))}
          </div>}

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit medicine' : 'Add medicine'}
        footer={<><button className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
          <button form="mform" className="btn-primary">Save</button></>}>
        <form id="mform" onSubmit={save} className="space-y-3">
          <div><label className="label">Name</label><input className="input" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Dosage</label><input className="input" placeholder="5 mg" value={form.dosage} onChange={e => setForm({ ...form, dosage: e.target.value })} /></div>
            <div><label className="label">Reminder time</label><input type="time" className="input" value={form.reminderTime} onChange={e => setForm({ ...form, reminderTime: e.target.value })} /></div>
          </div>
          <div>
            <label className="label">Timings</label>
            <div className="flex flex-wrap gap-2">
              {TIMINGS.map(t => (
                <button type="button" key={t} onClick={() => toggleT(t)}
                  className={`px-3 py-1.5 rounded-2xl text-sm border transition ${form.timings.includes(t) ? 'bg-mint-100 border-mint-300 text-mint-700' : 'border-gray-200 text-gray-500'}`}>{t}</button>
              ))}
            </div>
          </div>
          <div><label className="label">Notes</label><textarea className="input" rows="2" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
        </form>
      </Modal>
    </>
  );
}
