import { useEffect, useMemo, useState } from 'react';
import Modal from './Modal';

const eventTypeOptions = [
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

const statusOptions = ['Scheduled', 'Ongoing', 'Completed', 'Reviewed', 'Follow-up', 'Critical'];

export default function TimelineForm({ open, onClose, onSubmit, initialEvent }) {
  const [form, setForm] = useState({
    title: '',
    eventType: 'CKD Diagnosed',
    date: '',
    time: '',
    hospitalName: '',
    doctorName: '',
    shortDescription: '',
    detailedNotes: '',
    status: 'Scheduled',
    uploadedFiles: []
  });
  const [attachments, setAttachments] = useState('');

  useEffect(() => {
    if (initialEvent) {
      setForm({ ...initialEvent });
      setAttachments((initialEvent.uploadedFiles || []).join(', '));
    } else {
      setForm({
        title: '',
        eventType: 'CKD Diagnosed',
        date: '',
        time: '',
        hospitalName: '',
        doctorName: '',
        shortDescription: '',
        detailedNotes: '',
        status: 'Scheduled',
        uploadedFiles: []
      });
      setAttachments('');
    }
  }, [initialEvent, open]);

  const canSave = useMemo(
    () => form.title.trim() && form.date && form.time && form.eventType,
    [form]
  );

  const handleChange = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = { ...form, title: form.title.trim(), uploadedFiles: attachments.split(',').map((item) => item.trim()).filter(Boolean) };
    if (!canSave) return;
    onSubmit(trimmed);
  };

  return (
    <Modal open={open} onClose={onClose} title={initialEvent ? 'Edit Timeline Event' : 'Create Timeline Event'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="label">Title</span>
            <input value={form.title} onChange={handleChange('title')} className="input" placeholder="e.g. Hospital Admission" />
          </label>
          <label className="block">
            <span className="label">Event type</span>
            <select value={form.eventType} onChange={handleChange('eventType')} className="input">
              {eventTypeOptions.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="label">Date</span>
            <input type="date" value={form.date} onChange={handleChange('date')} className="input" />
          </label>
          <label className="block">
            <span className="label">Time</span>
            <input type="time" value={form.time} onChange={handleChange('time')} className="input" />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="label">Hospital / center</span>
            <input value={form.hospitalName} onChange={handleChange('hospitalName')} className="input" placeholder="e.g. Harbor Kidney Care" />
          </label>
          <label className="block">
            <span className="label">Doctor</span>
            <input value={form.doctorName} onChange={handleChange('doctorName')} className="input" placeholder="e.g. Dr. Sara Lin" />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="label">Status</span>
            <select value={form.status} onChange={handleChange('status')} className="input">
              {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="label">Attachments</span>
            <input value={attachments} onChange={(e) => setAttachments(e.target.value)} className="input" placeholder="File names separated by commas" />
          </label>
        </div>

        <label className="block">
          <span className="label">Short description</span>
          <textarea value={form.shortDescription} onChange={handleChange('shortDescription')} rows={3} className="input" placeholder="Quick summary of the event" />
        </label>

        <label className="block">
          <span className="label">Detailed notes</span>
          <textarea value={form.detailedNotes} onChange={handleChange('detailedNotes')} rows={5} className="input" placeholder="Add any clinic notes, recommendations, and follow-up instructions" />
        </label>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="btn-ghost px-5 py-2.5">Cancel</button>
          <button type="submit" disabled={!canSave} className="btn-primary px-5 py-2.5 disabled:opacity-60 disabled:cursor-not-allowed">
            {initialEvent ? 'Save changes' : 'Create event'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
