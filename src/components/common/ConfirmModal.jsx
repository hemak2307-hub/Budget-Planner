import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Modal } from './Modal';

export function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmText = 'Delete', confirmVariant = 'danger' }) {
  const btnColor = confirmVariant === 'danger'
    ? 'bg-rose-600 hover:bg-rose-700 text-white'
    : 'bg-lavender-600 hover:bg-lavender-700 text-white';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-md">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-500 shrink-0">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {message}
          </p>
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-xl border border-cream-300 dark:border-navy-700 text-slate-700 dark:text-slate-300 hover:bg-cream-100 dark:hover:bg-navy-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-colors shadow-sm ${btnColor}`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
