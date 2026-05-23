import Modal from './Modal';

export default function DeleteConfirmationModal({ open, onClose, onConfirm, itemLabel, title = 'Delete item', description }) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
        <p>Are you sure you want to delete <span className="font-semibold">{itemLabel}</span>?</p>
        <p>{description || 'This action cannot be undone. The record will be removed permanently.'}</p>
      </div>
      <div className="mt-5 flex justify-end gap-3">
        <button onClick={onClose} className="btn-ghost px-5 py-2.5">Cancel</button>
        <button onClick={onConfirm} className="rounded-2xl bg-red-600 px-5 py-2.5 text-white hover:bg-red-700 transition">Delete</button>
      </div>
    </Modal>
  );
}
