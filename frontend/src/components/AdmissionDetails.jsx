import { useState } from 'react';

const tabs = ['Overview', 'Reports', 'Prescriptions', 'Discharge Summary', 'Billing'];

export default function AdmissionDetails({ admission }) {
  const [activeTab, setActiveTab] = useState('Overview');

  if (!admission) return null;

  return (
    <div className="space-y-6 text-sm text-gray-700 dark:text-gray-200">
      <div className="grid gap-3 sm:grid-cols-2">
        <Detail label="Admission ID" value={admission.admissionId} />
        <Detail label="Admission date" value={new Date(admission.admissionDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} />
        <Detail label="Discharge date" value={new Date(admission.dischargeDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} />
        <Detail label="Department" value={admission.department} />
        <Detail label="Room" value={admission.roomNumber} />
        <Detail label="Doctor" value={admission.attendingDoctor} />
        <Detail label="Status" value={admission.status} badge />
        <Detail label="Insurance" value={admission.insuranceStatus} />
      </div>

      <div className="rounded-3xl border border-gray-200/80 bg-white p-1 dark:border-[#1f3a3a] dark:bg-[#122427]">
        <div className="grid grid-cols-5 gap-1 p-1">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`rounded-3xl px-3 py-2 text-xs font-semibold transition ${activeTab === tab ? 'bg-gradient-to-r from-mint-400 to-aqua-400 text-white' : 'text-gray-500 dark:text-gray-400 hover:bg-white/10 dark:hover:bg-white/5'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-gray-200/80 bg-white p-5 dark:border-[#1f3a3a] dark:bg-[#0f1818]">
        {activeTab === 'Overview' && (
          <div className="space-y-4">
            <Section title="Reason for admission" value={admission.reasonForAdmission} />
            <Section title="Symptoms" value={admission.symptoms} />
            <Section title="Treatment summary" value={admission.treatmentSummary} />
            <Section title="Procedures performed" value={admission.proceduresPerformed} />
            <Section title="Dialysis" value={admission.dialysisDone} />
          </div>
        )}
        {activeTab === 'Reports' && (
          <UploadPreview title="Reports" files={admission.uploadedReports} />
        )}
        {activeTab === 'Prescriptions' && (
          <UploadPreview title="Prescriptions" files={admission.uploadedPrescriptions} />
        )}
        {activeTab === 'Discharge Summary' && (
          <div className="space-y-4">
            <Section title="Discharge summary" value={admission.dischargeSummary} />
            <Section title="Follow-up" value={admission.followUpInstructions} />
          </div>
        )}
        {activeTab === 'Billing' && (
          <div className="space-y-4">
            <Section title="Bill amount" value={admission.billAmount} />
            <Section title="Insurance status" value={admission.insuranceStatus} />
          </div>
        )}
      </div>
    </div>
  );
}

function Detail({ label, value, badge }) {
  return (
    <div className="rounded-3xl border border-gray-200/80 bg-mint-50/80 p-4 dark:border-[#183137] dark:bg-[#10201f]">
      <div className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">{label}</div>
      {badge ? (
        <span className="mt-2 inline-flex rounded-full bg-aqua-100 px-3 py-1 text-xs font-semibold text-aqua-700 dark:bg-aqua-900/30 dark:text-aqua-200">{value}</span>
      ) : (
        <div className="mt-2 font-medium">{value}</div>
      )}
    </div>
  );
}

function Section({ title, value }) {
  return (
    <div>
      <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">{title}</div>
      <div className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{value}</div>
    </div>
  );
}

function UploadPreview({ title, files }) {
  return (
    <div>
      <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">{title}</div>
      <div className="grid gap-3 sm:grid-cols-2">
        {files?.map((file) => (
          <div key={file} className="rounded-3xl border border-gray-200/80 bg-mint-50/80 p-4 dark:border-[#183137] dark:bg-[#10201f]">
            <div className="text-sm font-semibold">{file}</div>
            <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">PDF/Image preview</div>
          </div>
        ))}
      </div>
      {!files?.length && <div className="text-sm text-gray-500 dark:text-gray-400">No files uploaded.</div>}
    </div>
  );
}
