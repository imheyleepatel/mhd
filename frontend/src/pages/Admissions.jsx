import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import AdmissionCard from '../components/AdmissionCard';
import AdmissionDetails from '../components/AdmissionDetails';
import AdmissionForm from '../components/AdmissionForm';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import Empty from '../components/Empty';
import Modal from '../components/Modal';
import { mockAdmissionsData } from '../mockAdmissionsData';

const statusOptions = ['All statuses', 'Active', 'Discharged', 'Completed', 'Follow-up', 'Scheduled', 'Critical'];

export default function AdmissionsPage() {
  const [admissions, setAdmissions] = useState(() => [...mockAdmissionsData].sort((a, b) => new Date(b.admissionDate) - new Date(a.admissionDate)));
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [viewMode, setViewMode] = useState('card');
  const [activeAdmission, setActiveAdmission] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [detailAdmission, setDetailAdmission] = useState(null);

  const filteredAdmissions = useMemo(() => {
    return admissions.filter((item) => {
      const text = [item.admissionId, item.hospitalName, item.department, item.attendingDoctor, item.diagnosis, item.reasonForAdmission, item.symptoms].join(' ').toLowerCase();
      const matchesText = text.includes(query.toLowerCase());
      const matchesStatus = statusFilter === 'All statuses' || item.status === statusFilter;
      return matchesText && matchesStatus;
    });
  }, [admissions, query, statusFilter]);

  const stats = useMemo(() => ({
    total: admissions.length,
    active: admissions.filter((item) => item.status === 'Active').length,
    discharged: admissions.filter((item) => item.status === 'Discharged').length,
    pendingInsurance: admissions.filter((item) => item.insuranceStatus === 'Pending').length
  }), [admissions]);

  const openCreate = () => {
    setActiveAdmission(null);
    setOpenForm(true);
  };

  const openEdit = (admission) => {
    setActiveAdmission(admission);
    setOpenForm(true);
  };

  const openDeleteConfirm = (admission) => {
    setActiveAdmission(admission);
    setOpenDelete(true);
  };

  const handleSubmit = (payload) => {
    if (activeAdmission) {
      setAdmissions((prev) => prev.map((item) => (item.admissionId === activeAdmission.admissionId ? { ...item, ...payload } : item)));
      toast.success('Admission record updated successfully');
    } else {
      const newAdmission = { ...payload, admissionId: `ADM-${Date.now()}` };
      setAdmissions((prev) => [newAdmission, ...prev]);
      toast.success('Admission added to record');
    }
    setOpenForm(false);
  };

  const confirmDelete = () => {
    setAdmissions((prev) => prev.filter((item) => item.admissionId !== activeAdmission.admissionId));
    setOpenDelete(false);
    setActiveAdmission(null);
    toast.success('Admission record deleted');
  };

  return (
    <>
      <PageHeader title="Hospital Admissions" subtitle="Manage admissions, review clinical details, and keep CKD care organized." />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <SummaryCard label="Total admissions" value={stats.total} accent="text-mint-600" />
        <SummaryCard label="Active admissions" value={stats.active} accent="text-aqua-600" />
        <SummaryCard label="Discharged" value={stats.discharged} accent="text-gray-700" />
        <SummaryCard label="Insurance pending" value={stats.pendingInsurance} accent="text-yellow-600" />
      </div>

      <div className="card mb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto] flex-1">
            <div className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search admissions..." className="input pr-12" />
              <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-gray-400">🔎</span>
            </div>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input">
              {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-3xl bg-slate-50 px-3 py-2 text-sm text-gray-600 dark:bg-[#10201f] dark:text-gray-300">
              View
              <button onClick={() => setViewMode('card')} className={`ml-2 rounded-full px-3 py-1 ${viewMode === 'card' ? 'bg-mint-400 text-white' : 'text-gray-500'}`}>Card</button>
              <button onClick={() => setViewMode('table')} className={`ml-2 rounded-full px-3 py-1 ${viewMode === 'table' ? 'bg-mint-400 text-white' : 'text-gray-500'}`}>Table</button>
            </div>
            <button onClick={openCreate} className="btn-primary px-5 py-2.5">+ New admission</button>
          </div>
        </div>
      </div>

      {filteredAdmissions.length === 0 ? (
        <Empty icon="🏥" title="No admissions found" subtitle="Try another search or add an admission record." action={<button onClick={openCreate} className="btn-primary px-5 py-2.5">Create admission</button>} />
      ) : viewMode === 'card' ? (
        <div className="grid gap-4 xl:grid-cols-2">
          {filteredAdmissions.map((admission) => (
            <AdmissionCard key={admission.admissionId} admission={admission} onEdit={openEdit} onDelete={openDeleteConfirm} onView={setDetailAdmission} />
          ))}
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="min-w-full text-sm text-left text-gray-600 dark:text-gray-300">
            <thead className="border-b border-gray-200 dark:border-[#1f3a3a] bg-mint-50 dark:bg-[#10201f]">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Hospital</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Admission</th>
                <th className="px-4 py-3">Doctor</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAdmissions.map((admission) => (
                <tr key={admission.admissionId} className="border-b border-gray-200 dark:border-[#1f3a3a] hover:bg-gray-50 dark:hover:bg-white/5">
                  <td className="px-4 py-4 font-medium">{admission.admissionId}</td>
                  <td className="px-4 py-4">{admission.hospitalName}</td>
                  <td className="px-4 py-4">{admission.department}</td>
                  <td className="px-4 py-4">{new Date(admission.admissionDate).toLocaleDateString()}</td>
                  <td className="px-4 py-4">{admission.attendingDoctor}</td>
                  <td className="px-4 py-4"><span className="rounded-full bg-mint-100 px-3 py-1 text-xs font-semibold text-mint-700 dark:bg-mint-900/30 dark:text-mint-200">{admission.status}</span></td>
                  <td className="px-4 py-4 space-x-2">
                    <button onClick={() => setDetailAdmission(admission)} className="btn-ghost px-3 py-1">View</button>
                    <button onClick={() => openEdit(admission)} className="btn-ghost px-3 py-1">Edit</button>
                    <button onClick={() => openDeleteConfirm(admission)} className="btn-ghost px-3 py-1 text-red-600">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AdmissionForm open={openForm} onClose={() => setOpenForm(false)} onSubmit={handleSubmit} initialAdmission={activeAdmission} />

      <DeleteConfirmationModal
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        onConfirm={confirmDelete}
        itemLabel={activeAdmission?.admissionId}
        title="Delete admission record"
        description={`Delete ${activeAdmission?.admissionId} from the admissions list? This cannot be undone.`}
      />

      <Modal open={Boolean(detailAdmission)} onClose={() => setDetailAdmission(null)} title={detailAdmission?.hospitalName || 'Admission details'}>
        {detailAdmission && <AdmissionDetails admission={detailAdmission} />}
      </Modal>
    </>
  );
}

function SummaryCard({ label, value, accent }) {
  return (
    <motion.div whileHover={{ y: -2 }} className="card">
      <div className="text-sm uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">{label}</div>
      <div className={`mt-4 text-3xl font-semibold ${accent}`}>{value}</div>
    </motion.div>
  );
}
