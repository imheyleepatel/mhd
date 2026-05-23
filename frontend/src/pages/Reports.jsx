import { useEffect, useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import PageHeader from '../components/PageHeader';
import Skeleton from '../components/Skeleton';
import { Reports } from '../api/services';

const fmt = (d) => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

export default function ReportsPage() {
  const [tab, setTab] = useState('weekly');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    (tab === 'weekly' ? Reports.weekly() : Reports.monthly())
      .then(setData).finally(() => setLoading(false));
  }, [tab]);

  if (loading) return <Skeleton rows={3} />;
  const series = (data?.series || []).map(p => ({
    date: fmt(p.date),
    pre: p.preWeight, post: p.postWeight,
    fluid: p.fluidRemoved,
    sys: parseInt((p.preBP || '').split('/')[0]) || 0,
    dia: parseInt((p.preBP || '').split('/')[1]) || 0
  }));

  return (
    <>
      <PageHeader title="Reports" subtitle="Reflecting on your progress, gently."
        action={
          <div className="bg-white dark:bg-[#142020] rounded-2xl p-1 flex">
            {['weekly','monthly'].map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-1.5 rounded-xl text-sm capitalize ${tab===t ? 'bg-gradient-to-r from-mint-400 to-aqua-400 text-white' : 'text-gray-500'}`}>
                {t}
              </button>
            ))}
          </div>
        } />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="Sessions" value={data.sessions} />
        <Stat label="Total fluid" value={`${data.totalFluidRemoved} L`} />
        <Stat label="Avg weight drop" value={`${data.avgWeightDrop} kg`} />
        <Stat label="Avg pre BP" value={data.avgPreBP?.sys ? `${data.avgPreBP.sys}/${data.avgPreBP.dia}` : '—'} />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <Chart title="Weight">
          <LineChart data={series}>
            <CartesianGrid stroke="#eef5f2" /><XAxis dataKey="date" fontSize={12} /><YAxis fontSize={12} /><Tooltip />
            <Line type="monotone" dataKey="pre" stroke="#3bb583" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="post" stroke="#48aec8" strokeWidth={2.5} dot={false} />
          </LineChart>
        </Chart>
        <Chart title="Blood pressure">
          <LineChart data={series}>
            <CartesianGrid stroke="#eef5f2" /><XAxis dataKey="date" fontSize={12} /><YAxis fontSize={12} /><Tooltip />
            <Line type="monotone" dataKey="sys" stroke="#2a93ae" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="dia" stroke="#8bdcb9" strokeWidth={2.5} dot={false} />
          </LineChart>
        </Chart>
        <Chart title="Fluid removed (L)" full>
          <BarChart data={series}>
            <CartesianGrid stroke="#eef5f2" /><XAxis dataKey="date" fontSize={12} /><YAxis fontSize={12} /><Tooltip />
            <Bar dataKey="fluid" fill="#5cc89a" radius={[8,8,0,0]} />
          </BarChart>
        </Chart>
      </div>
    </>
  );
}
const Stat = ({ label, value }) => (
  <div className="card"><div className="text-xs uppercase text-gray-500">{label}</div>
    <div className="text-2xl font-semibold mt-1">{value}</div></div>
);
const Chart = ({ title, children, full }) => (
  <div className={`card ${full ? 'md:col-span-2' : ''}`}>
    <div className="font-medium mb-3">{title}</div>
    <div className="h-56"><ResponsiveContainer>{children}</ResponsiveContainer></div>
  </div>
);
