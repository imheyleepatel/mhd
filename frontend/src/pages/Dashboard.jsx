import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from 'recharts';
import PageHeader from '../components/PageHeader';
import Skeleton from '../components/Skeleton';
import { Reports } from '../api/services';
import { useAuth } from '../context/AuthContext';

const fmt = (d) => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const greet = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};

const Stat = ({ label, value, accent }) => (
  <motion.div whileHover={{ y: -2 }} className="card">
    <div className="text-xs uppercase tracking-wide text-gray-500">{label}</div>
    <div className={`text-2xl font-semibold mt-1 ${accent || ''}`}>{value}</div>
  </motion.div>
);

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    Reports.dashboard().then(setData).finally(() => setLoading(false));
  }, []);

  if (loading) return <Skeleton rows={4} />;
  const s = data?.summary || { series: [] };
  const last = data?.last;
  const series = (s.series || []).map(p => ({
    date: fmt(p.date),
    pre: p.preWeight, post: p.postWeight,
    fluid: p.fluidRemoved,
    sys: parseInt((p.preBP || '').split('/')[0]) || 0,
    dia: parseInt((p.preBP || '').split('/')[1]) || 0
  }));

  return (
    <>
      <PageHeader
        title={`${greet()}, ${user?.name?.split(' ')[0] || 'friend'} 🌿`}
        subtitle="Take it slow and breathe. Here’s a calm look at your last 30 days." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="Sessions / mo" value={s.sessions} />
        <Stat label="Fluid removed" value={`${s.totalFluidRemoved} L`} accent="text-aqua-600" />
        <Stat label="Avg pre-BP" value={s.avgPreBP?.sys ? `${s.avgPreBP.sys}/${s.avgPreBP.dia}` : '—'} />
        <Stat label="Avg weight drop" value={`${s.avgWeightDrop} kg`} accent="text-mint-600" />
      </div>

      <div className="card mt-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <div className="text-sm text-gray-500">Last dialysis</div>
            <div className="text-lg font-medium">
              {last ? new Date(last.dialysisDate).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) : 'No sessions yet'}
            </div>
          </div>
          {last && <span className="badge">{last.hospitalName || last.dialysisType}</span>}
        </div>
        {last && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
            <Mini label="Pre weight" v={`${last.preWeight} kg`} />
            <Mini label="Post weight" v={`${last.postWeight} kg`} />
            <Mini label="Pre BP" v={last.preBP || '—'} />
            <Mini label="Fluid" v={`${last.fluidRemoved} L`} />
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        <Chart title="Weight trend">
          <LineChart data={series}>
            <CartesianGrid stroke="#eef5f2" />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} domain={['auto','auto']} />
            <Tooltip />
            <Line type="monotone" dataKey="pre" stroke="#3bb583" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="post" stroke="#48aec8" strokeWidth={2.5} dot={false} />
          </LineChart>
        </Chart>
        <Chart title="Blood pressure (pre)">
          <LineChart data={series}>
            <CartesianGrid stroke="#eef5f2" />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip />
            <Line type="monotone" dataKey="sys" stroke="#2a93ae" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="dia" stroke="#8bdcb9" strokeWidth={2.5} dot={false} />
          </LineChart>
        </Chart>
        <Chart title="Fluid removed (L)" full>
          <BarChart data={series}>
            <CartesianGrid stroke="#eef5f2" />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip />
            <Bar dataKey="fluid" fill="#5cc89a" radius={[8,8,0,0]} />
          </BarChart>
        </Chart>
      </div>
    </>
  );
}

const Mini = ({ label, v }) => (
  <div className="rounded-2xl bg-mint-50 dark:bg-[#142020] p-3">
    <div className="text-xs text-gray-500">{label}</div>
    <div className="font-semibold mt-0.5">{v}</div>
  </div>
);

const Chart = ({ title, children, full }) => (
  <div className={`card ${full ? 'md:col-span-2' : ''}`}>
    <div className="font-medium mb-3">{title}</div>
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer>
    </div>
  </div>
);
