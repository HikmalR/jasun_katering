"use client";

export default function ConfirmModal({
  title,
  message,
  confirmText = "Ya",
  cancelText = "Tidak",
  onConfirm,
  onCancel,
  loading = false,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-[32px] bg-white shadow-2xl ring-1 ring-black/10 overflow-hidden">
        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-4 mb-5">
            <div className="flex h-14 w-14 aspect-square items-center justify-center rounded-full bg-[#FFE600] text-[#1F3A1F] shadow-sm ring-1 ring-black/10">
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 9v2m0 4h.01" />
                <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
              <p className="mt-2 text-gray-600 leading-relaxed">{message}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className="inline-flex items-center justify-center rounded-2xl bg-[#006D33] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#005228] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Memproses..." : confirmText}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
            >
              {cancelText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
