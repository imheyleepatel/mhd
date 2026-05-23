import { motion } from 'framer-motion';

const typeOptions = [
  'All event types',
  'CKD Diagnosed',
  'Fistula Surgery',
  'Dialysis Started',
  'Hospital Admission',
  'Emergency Visit',
  'Blood Transfusion',
  'Infection',
  'Lab Report',
  'Doctor Consultation',
  'Medication Change',
  'Transplant Consultation'
];

const statusOptions = ['All statuses', 'Scheduled', 'Ongoing', 'Completed', 'Reviewed', 'Follow-up', 'Critical'];

export default function TimelineFilter({ query, onQuery, filterType, onFilterType, filterStatus, onFilterStatus, onOpenForm }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card mb-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="grid gap-3 md:grid-cols-[1fr_auto] flex-1">
          <div className="relative">
            <input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search timeline events..."
              className="input pr-12"
            />
            <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-gray-400">🔍</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <select value={filterType} onChange={(e) => onFilterType(e.target.value)} className="input">
              {typeOptions.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
            <select value={filterStatus} onChange={(e) => onFilterStatus(e.target.value)} className="input">
              {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </div>
        </div>
        <button onClick={onOpenForm} className="btn-primary whitespace-nowrap px-5 py-2.5">
          + Add timeline event
        </button>
      </div>
    </motion.div>
  );
}
