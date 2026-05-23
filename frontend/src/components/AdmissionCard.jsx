import { motion } from 'framer-motion';

const statusClasses = {
  Discharged: 'bg-mint-100 text-mint-700 dark:bg-mint-900/30 dark:text-mint-200',
  Active: 'bg-aqua-100 text-aqua-700 dark:bg-aqua-900/30 dark:text-aqua-200',
  'Follow-up': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200',
  Completed: 'bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-gray-200',
  Scheduled: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-200',
  Critical: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200'
};

export default function AdmissionCard({ admission, onEdit, onDelete, onView }) {
  return (
    <motion.div layout whileHover={{ y: -2 }} className="card relative overflow-hidden border border-gray-200/80 bg-white/95 shadow-soft transition hover:border-mint-200 dark:border-[#183137] dark:bg-[#0c1919]">
      <div className="absolute right-0 top-0 h-full w-2 bg-gradient-to-b from-mint-400 to-aqua-400" />
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-sm uppercase tracking-[0.22em] text-gray-500 dark:text-gray-400">{admission.department}</div>
            <div className="text-xl font-semibold mt-2">{admission.hospitalName}</div>
            <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">{admission.reasonForAdmission}</div>
          </div>
          <div className="text-right text-sm text-gray-500 dark:text-gray-400">
            <div>{new Date(admission.admissionDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</div>
            <div className="mt-1">Room {admission.roomNumber}</div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <Info label="Doctor" value={admission.attendingDoctor} />
          <Info label="Diagnosis" value={admission.diagnosis} />
          <Info label="Status" value={admission.status} badge />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button onClick={() => onView(admission)} className="btn-ghost px-4 py-2">View details</button>
          <button onClick={() => onEdit(admission)} className="btn-ghost px-4 py-2">Edit</button>
          <button onClick={() => onDelete(admission)} className="rounded-2xl bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-200 dark:hover:bg-red-800/50">Delete</button>
        </div>
      </div>
    </motion.div>
  );
}

function Info({ label, value, badge }) {
  return (
    <div className="rounded-3xl border border-gray-200/70 bg-mint-50/70 p-4 text-sm dark:border-[#183137] dark:bg-[#10201f]">
      <div className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">{label}</div>
      {badge ? (
        <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[value] || 'bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-gray-200'}`}>{value}</span>
      ) : (
        <div className="mt-2 font-medium text-gray-800 dark:text-gray-100">{value}</div>
      )}
    </div>
  );
}
