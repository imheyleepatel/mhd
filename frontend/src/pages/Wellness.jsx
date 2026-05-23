import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import PageHeader from '../components/PageHeader';
import { Water, Mood } from '../api/services';

const MOODS = [
  { v: 'great', e: '😊', label: 'Great' },
  { v: 'good',  e: '🙂', label: 'Good' },
  { v: 'okay',  e: '😐', label: 'Okay' },
  { v: 'low',   e: '😔', label: 'Low' },
  { v: 'rough', e: '😢', label: 'Rough' },
];
const fmt = (d) => new Date(d).toLocaleDateString(undefined, { month:'short', day:'numeric' });

export default function Wellness() {
  const [water, setWater] = useState([]);
  const [moods, setMoods] = useState([]);
  const [note, setNote] = useState('');

  const load = async () => {
    setWater(await Water.list());
    setMoods(await Mood.list());
  };
  useEffect(() => { load(); }, []);

  const addWater = async (amt) => { await Water.add(amt); toast.success(`+${amt}ml`); load(); };
  const logMood = async (m) => { await Mood.add({ mood: m, note }); toast.success('Saved 🌸'); setNote(''); load(); };

  // group water by day
  const byDay = {};
  water.forEach(w => {
    const k = fmt(w.date);
    byDay[k] = (byDay[k] || 0) + w.amount;
  });
  const series = Object.entries(byDay).map(([date, ml]) => ({ date, ml }));

  const todayTotal = water
    .filter(w => new Date(w.date).toDateString() === new Date().toDateString())
    .reduce((a,b) => a + b.amount, 0);

  return (
    <>
      <PageHeader title="Wellness" subtitle="A few small acts of care today." />

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <div className="flex justify-between items-end">
            <div>
              <div className="text-sm text-gray-500">Water today</div>
              <div className="text-3xl font-semibold mt-1">{todayTotal} <span className="text-base text-gray-400">ml</span></div>
            </div>
            <div className="text-3xl">💧</div>
          </div>
          <div className="flex gap-2 mt-4 flex-wrap">
            {[100, 200, 250, 500].map(a => (
              <button key={a} onClick={() => addWater(a)} className="btn-ghost border border-aqua-100">+{a}ml</button>
            ))}
          </div>
          <div className="h-44 mt-4">
            <ResponsiveContainer>
              <BarChart data={series}>
                <CartesianGrid stroke="#eef5f2" />
                <XAxis dataKey="date" fontSize={12} /><YAxis fontSize={12} /><Tooltip />
                <Bar dataKey="ml" fill="#48aec8" radius={[8,8,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="text-sm text-gray-500">How are you feeling?</div>
          <div className="flex gap-2 mt-3 flex-wrap">
            {MOODS.map(m => (
              <button key={m.v} onClick={() => logMood(m.v)}
                className="px-3 py-2 rounded-2xl bg-mint-50 hover:bg-mint-100 transition text-sm flex items-center gap-2">
                <span className="text-xl">{m.e}</span>{m.label}
              </button>
            ))}
          </div>
          <textarea rows="2" placeholder="A short note (optional)…" value={note} onChange={e => setNote(e.target.value)} className="input mt-3" />
          <div className="mt-4">
            <div className="text-sm text-gray-500 mb-2">Recent moods</div>
            <div className="flex gap-2 flex-wrap">
              {moods.slice(-10).reverse().map(m => (
                <span key={m._id} className="badge">{MOODS.find(x => x.v === m.mood)?.e} {fmt(m.date)}</span>
              ))}
              {moods.length === 0 && <div className="text-sm text-gray-400">No entries yet — that’s okay.</div>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
