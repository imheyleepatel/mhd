import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import Modal from '../components/Modal';
import TimelineFilter from '../components/TimelineFilter';
import TimelineCard from '../components/TimelineCard';
import TimelineForm from '../components/TimelineForm';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import Empty from '../components/Empty';
import { mockTimelineData } from '../mockTimelineData';

const statusLabels = ['Scheduled', 'Ongoing', 'Completed', 'Reviewed', 'Follow-up', 'Critical'];

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function groupByYearMonth(events) {
  return events.reduce((acc, event) => {
    const date = new Date(event.date);
    const year = date.getFullYear();
    const month = monthNames[date.getMonth()];
    acc[year] = acc[year] || {};
    acc[year][month] = acc[year][month] || [];
    acc[year][month].push(event);
    return acc;
  }, {});
}

const getMetric = (events, status) => events.filter((event) => event.status === status).length;

export default function Timeline() {
  const [events, setEvents] = useState(() => [...mockTimelineData].sort((a, b) => new Date(b.date) - new Date(a.date)));
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState('All event types');
  const [filterStatus, setFilterStatus] = useState('All statuses');
  const [openForm, setOpenForm] = useState(false);
  const [activeEvent, setActiveEvent] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [detailEvent, setDetailEvent] = useState(null);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const textMatch = [event.title, event.eventType, event.hospitalName, event.doctorName, event.shortDescription, event.detailedNotes]
        .join(' ').toLowerCase().includes(query.toLowerCase());
      const typeMatch = filterType === 'All event types' || event.eventType === filterType;
      const statusMatch = filterStatus === 'All statuses' || event.status === filterStatus;
      return textMatch && typeMatch && statusMatch;
    });
  }, [events, query, filterType, filterStatus]);

  const groupedEvents = useMemo(() => groupByYearMonth(filteredEvents), [filteredEvents]);

  const stats = useMemo(() => ({
    total: events.length,
    critical: getMetric(events, 'Critical'),
    scheduled: getMetric(events, 'Scheduled'),
    reviewed: getMetric(events, 'Reviewed')
  }), [events]);

  const openCreate = () => {
    setActiveEvent(null);
    setOpenForm(true);
  };

  const openEdit = (event) => {
    setActiveEvent(event);
    setOpenForm(true);
  };

  const openDelete = (event) => {
    setActiveEvent(event);
    setShowDelete(true);
  };

  const handleSubmit = (eventData) => {
    if (activeEvent) {
      setEvents((prev) => prev.map((item) => (item.id === activeEvent.id ? { ...item, ...eventData } : item)));
      toast.success('Timeline event updated successfully');
    } else {
      const newEvent = { ...eventData, id: `ev-${Date.now()}` };
      setEvents((prev) => [newEvent, ...prev]);
      toast.success('Timeline event created successfully');
    }
    setOpenForm(false);
  };

  const confirmDelete = () => {
    setEvents((prev) => prev.filter((event) => event.id !== activeEvent.id));
    setShowDelete(false);
    setActiveEvent(null);
    toast.success('Event deleted from timeline');
  };

  return (
    <>
      <PageHeader
        title="CKD Patient Timeline"
        subtitle="Track diagnoses, admissions, consultations, and care milestones in one health timeline."
        action={null}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total events" value={stats.total} accent="text-mint-600" />
        <StatCard label="Scheduled" value={stats.scheduled} accent="text-aqua-600" />
        <StatCard label="Critical alerts" value={stats.critical} accent="text-red-600" />
        <StatCard label="Reviewed" value={stats.reviewed} accent="text-gray-700" />
      </div>

      <TimelineFilter
        query={query}
        onQuery={setQuery}
        filterType={filterType}
        onFilterType={setFilterType}
        filterStatus={filterStatus}
        onFilterStatus={setFilterStatus}
        onOpenForm={openCreate}
      />

      {filteredEvents.length === 0 ? (
        <Empty
          icon="🩺"
          title="No timeline events found"
          subtitle="Try a different search phrase, filter combination, or add a new event."
          action={<button onClick={openCreate} className="btn-primary px-5 py-2.5">Add first event</button>} />
      ) : (
        <div className="space-y-10">
          {Object.entries(groupedEvents).sort((a, b) => b[0] - a[0]).map(([year, months]) => (
            <div key={year} className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-3xl bg-mint-50 text-mint-700 grid place-items-center text-lg font-semibold dark:bg-[#153432] dark:text-mint-300">{year}</div>
                <div className="text-lg font-semibold tracking-tight">{year} patient history</div>
              </div>
              <div className="space-y-8">
                {Object.entries(months).map(([month, monthEvents]) => (
                  <section key={`${year}-${month}`} className="rounded-[2rem] border border-gray-200/70 bg-white/90 p-5 shadow-soft dark:border-[#1f3632] dark:bg-[#0e1919]">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">{month}</div>
                        <div className="text-xl font-semibold">{monthEvents.length} event{monthEvents.length > 1 ? 's' : ''}</div>
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Latest: {new Date(monthEvents[0].date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</div>
                    </div>
                    <div className="grid gap-4">
                      {monthEvents.sort((a, b) => new Date(b.date) - new Date(a.date)).map((event) => (
                        <TimelineCard
                          key={event.id}
                          event={event}
                          onEdit={openEdit}
                          onDelete={openDelete}
                          onView={setDetailEvent}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <TimelineForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
        initialEvent={activeEvent}
      />

      <DeleteConfirmationModal
        open={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={confirmDelete}
        itemLabel={activeEvent?.title || 'this event'}
      />

      <Modal open={Boolean(detailEvent)} onClose={() => setDetailEvent(null)} title={detailEvent?.title || ''}>
        {detailEvent && (
          <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
            <div className="grid gap-3 sm:grid-cols-2">
              <Meta label="Type" value={detailEvent.eventType} />
              <Meta label="Status" value={detailEvent.status} />
              <Meta label="Date" value={new Date(detailEvent.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} />
              <Meta label="Time" value={detailEvent.time} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Meta label="Hospital" value={detailEvent.hospitalName} />
              <Meta label="Doctor" value={detailEvent.doctorName} />
            </div>
            <div>
              <div className="font-semibold mb-2">Summary</div>
              <p>{detailEvent.shortDescription}</p>
            </div>
            <div>
              <div className="font-semibold mb-2">Notes</div>
              <p className="whitespace-pre-line">{detailEvent.detailedNotes}</p>
            </div>
            {detailEvent.uploadedFiles?.length > 0 && (
              <div>
                <div className="font-semibold mb-3">Attachments</div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {detailEvent.uploadedFiles.map((file) => (
                    <div key={file} className="rounded-2xl border border-gray-200/80 bg-white p-3 text-sm dark:border-[#1f3a3a] dark:bg-[#0f1818]">
                      <div className="font-medium">{file}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Preview</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}

function StatCard({ label, value, accent }) {
  return (
    <motion.div whileHover={{ y: -2 }} className="card">
      <div className="text-sm uppercase tracking-[0.24em] text-gray-500 dark:text-gray-400">{label}</div>
      <div className={`mt-3 text-3xl font-semibold ${accent}`}>{value}</div>
    </motion.div>
  );
}

function Meta({ label, value }) {
  return (
    <div className="rounded-3xl border border-gray-200/80 bg-mint-50/70 p-4 text-sm dark:border-[#183137] dark:bg-[#10201f]">
      <div className="text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">{label}</div>
      <div className="mt-2 font-medium">{value || 'Not set'}</div>
    </div>
  );
}
