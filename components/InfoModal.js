"use client";

export default function InfoModal({
  title,
  message,
  buttonText = "Tutup",
  onClose,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-[32px] bg-white shadow-2xl ring-1 ring-black/10 overflow-hidden">
        <div className="p-6 sm:p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#006D33] text-white shadow-sm">
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">{title}</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">{message}</p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-2xl bg-[#006D33] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#005228]"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}
