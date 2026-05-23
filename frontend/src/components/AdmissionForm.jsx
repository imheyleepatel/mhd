import { useEffect, useMemo, useState } from 'react';
import Modal from './Modal';
import UploadReports from './UploadReports';

const insuranceOptions = ['Approved', 'Pending', 'Denied'];
const statusOptions = ['Active', 'Discharged', 'Completed', 'Follow-up', 'Scheduled', 'Critical'];

export default function AdmissionForm({ open, onClose, onSubmit, initialAdmission }) {
  const [form, setForm] = useState({
    admissionDate: '',
    dischargeDate: '',
    hospitalName: '',
    department: '',
    roomNumber: '',
    attendingDoctor: '',
    diagnosis: '',
    symptoms: '',
    reasonForAdmission: '',
    treatmentSummary: '',
    proceduresPerformed: '',
    dialysisDone: 'No',
    medications: '',
    dischargeSummary: '',
    followUpInstructions: '',
    uploadedReports: [],
    uploadedPrescriptions: [],
    uploadedLabReports: [],
    billAmount: '',
    insuranceStatus: 'Pending',
    status: 'Scheduled'
  });

  useEffect(() => {
    if (initialAdmission) {
      setForm({
        ...initialAdmission,
        medications: initialAdmission.medications?.join(', ') || ''
      });
    } else {
      setForm((prev) => ({ ...prev, admissionDate: '', dischargeDate: '', hospitalName: '', department: '', roomNumber: '', attendingDoctor: '', diagnosis: '', symptoms: '', reasonForAdmission: '', treatmentSummary: '', proceduresPerformed: '', dialysisDone: 'No', medications: '', dischargeSummary: '', followUpInstructions: '', uploadedReports: [], uploadedPrescriptions: [], uploadedLabReports: [], billAmount: '', insuranceStatus: 'Pending', status: 'Scheduled' }));
    }
  }, [initialAdmission, open]);

  const canSave = useMemo(() => form.admissionDate && form.dischargeDate && form.hospitalName && form.attendingDoctor, [form]);

  const handleChange = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleArrayChange = (key) => (data) => setForm((prev) => ({ ...prev, [key]: data }));

  const submit = (e) => {
    e.preventDefault();
    if (!canSave) return;
    const payload = {
      ...form,
      medications: form.medications.split(',').map((text) => text.trim()).filter(Boolean)
    };
    onSubmit(payload);
  };

  return (
    <Modal open={open} onClose={onClose} title={initialAdmission ? 'Edit Admission Record' : 'New Admission Record'}>
      <form onSubmit={submit} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="label">Hospital / Clinic</span><input value={form.hospitalName} onChange={handleChange('hospitalName')} className="input" placeholder="Hospital name" /></label>
          <label className="block"><span className="label">Department</span><input value={form.department} onChange={handleChange('department')} className="input" placeholder="e.g. Nephrology" /></label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="label">Admission date</span><input type="date" value={form.admissionDate} onChange={handleChange('admissionDate')} className="input" /></label>
          <label className="block"><span className="label">Discharge date</span><input type="date" value={form.dischargeDate} onChange={handleChange('dischargeDate')} className="input" /></label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="label">Room number</span><input value={form.roomNumber} onChange={handleChange('roomNumber')} className="input" placeholder="Room / bed" /></label>
          <label className="block"><span className="label">Attending doctor</span><input value={form.attendingDoctor} onChange={handleChange('attendingDoctor')} className="input" placeholder="Doctor name" /></label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="label">Status</span><select value={form.status} onChange={handleChange('status')} className="input">{statusOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
          <label className="block"><span className="label">Insurance status</span><select value={form.insuranceStatus} onChange={handleChange('insuranceStatus')} className="input">{insuranceOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="label">Diagnosis</span><input value={form.diagnosis} onChange={handleChange('diagnosis')} className="input" placeholder="Primary diagnosis" /></label>
          <label className="block"><span className="label">Dialysis done</span><select value={form.dialysisDone} onChange={handleChange('dialysisDone')} className="input"><option>No</option><option>Yes</option></select></label>
        </div>
        <label className="block"><span className="label">Reason for admission</span><textarea value={form.reasonForAdmission} onChange={handleChange('reasonForAdmission')} rows={3} className="input" /></label>
        <label className="block"><span className="label">Symptoms</span><textarea value={form.symptoms} onChange={handleChange('symptoms')} rows={3} className="input" /></label>
        <label className="block"><span className="label">Treatment summary</span><textarea value={form.treatmentSummary} onChange={handleChange('treatmentSummary')} rows={3} className="input" /></label>
        <label className="block"><span className="label">Procedures performed</span><textarea value={form.proceduresPerformed} onChange={handleChange('proceduresPerformed')} rows={3} className="input" /></label>
        <label className="block"><span className="label">Medications</span><input value={form.medications} onChange={handleChange('medications')} className="input" placeholder="Comma-separated medicines" /></label>
        <label className="block"><span className="label">Discharge summary</span><textarea value={form.dischargeSummary} onChange={handleChange('dischargeSummary')} rows={3} className="input" /></label>
        <label className="block"><span className="label">Follow-up instructions</span><textarea value={form.followUpInstructions} onChange={handleChange('followUpInstructions')} rows={3} className="input" /></label>
        <div className="grid gap-4 sm:grid-cols-3">
          <UploadReports label="Reports" files={form.uploadedReports} onChange={handleArrayChange('uploadedReports')} />
          <UploadReports label="Prescriptions" files={form.uploadedPrescriptions} onChange={handleArrayChange('uploadedPrescriptions')} />
          <UploadReports label="Lab reports" files={form.uploadedLabReports} onChange={handleArrayChange('uploadedLabReports')} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block"><span className="label">Bill amount</span><input value={form.billAmount} onChange={handleChange('billAmount')} className="input" placeholder="$0.00" /></label>
          <div />
        </div>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="btn-ghost px-5 py-2.5">Cancel</button>
          <button type="submit" disabled={!canSave} className="btn-primary px-5 py-2.5 disabled:opacity-60 disabled:cursor-not-allowed">{initialAdmission ? 'Save admission' : 'Create admission'}</button>
        </div>
      </form>
    </Modal>
  );
}
