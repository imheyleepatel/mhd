import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const statusClasses = {
  Scheduled: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200',
  Ongoing: 'bg-mint-100 text-mint-700 dark:bg-mint-900/30 dark:text-mint-200',
  Completed: 'bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-gray-200',
  Reviewed: 'bg-aqua-100 text-aqua-700 dark:bg-aqua-900/30 dark:text-aqua-200',
  'Follow-up': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200',
  Critical: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-200'
};

const eventTypeIcons = {
  'CKD Diagnosed': '🧬',
  'Fistula Surgery': '🩺',
  'Dialysis Started': '💧',
  'Hospital Admission': '🏥',
  'Emergency Visit': '🚨',
  'Blood Transfusion': '🩸',
  Infection: '🦠',
  'Lab Report': '🧪',
  'Doctor Consultation': '👨‍⚕️',
  'Medication Change': '💊',
  'Transplant Consultation': '🔬'
};

export default function TimelineCard({ event, onEdit, onDelete, onView }) {
  const [expanded, setExpanded] = useState(false);
  const icon = eventTypeIcons[event.eventType] || '📌';
  return (
    <motion.div layout whileHover={{ y: -2 }} className="relative overflow-hidden rounded-3xl border border-gray-200/80 bg-white/90 p-5 shadow-soft transition hover:border-mint-200 dark:border-[#183137] dark:bg-[#0f1818]">
      <div className="absolute -left-5 top-5 h-5 w-5 rounded-full bg-gradient-to-br from-mint-400 to-aqua-400 shadow-lg" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span>{icon}</span>
            {event.title}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{event.eventType} · {event.hospitalName}</div>
        </div>
        <div className="text-right text-sm">
          <div className="font-semibold">{new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</div>
          <div className="text-gray-500 dark:text-gray-400">{event.time}</div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[event.status] || 'bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-gray-200'}`}>
          {event.status}
        </span>
        <span className="badge">{event.doctorName}</span>
      </div>
      <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">{event.shortDescription}</p>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mt-4 overflow-hidden text-sm text-gray-600 dark:text-gray-300">
            <div className="rounded-3xl border border-gray-200/80 bg-mint-50/80 p-4 dark:border-[#183137] dark:bg-[#122427]">
              <div className="font-medium text-sm mb-2">Detailed notes</div>
              <p className="leading-6">{event.detailedNotes}</p>
              {event.uploadedFiles?.length > 0 && (
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {event.uploadedFiles.map((file) => (
                    <div key={file} className="rounded-2xl border border-gray-200/70 bg-white p-3 text-xs text-gray-700 dark:border-[#1f3a3a] dark:bg-[#0f1818] dark:text-gray-200">
                      <span className="block font-semibold">{file}</span>
                      <span className="text-gray-500 dark:text-gray-400">Attachment preview</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <button onClick={() => setExpanded((value) => !value)} className="font-medium text-mint-600 hover:underline dark:text-mint-300">
            {expanded ? 'Collapse details' : 'Expand details'}
          </button>
          <button onClick={() => onView(event)} className="font-medium hover:underline">View modal</button>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => onEdit(event)} className="btn-ghost px-3 py-2">Edit</button>
          <button onClick={() => onDelete(event)} className="rounded-2xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-200 dark:hover:bg-red-800/50">
            Delete
          </button>
        </div>
      </div>
    </motion.div>
  );
}
