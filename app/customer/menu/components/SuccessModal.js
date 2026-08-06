"use client";

import Image from "next/image";
import Link from "next/link";

export default function SuccessModal({ item, quantity, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="fixed inset-0 bg-black/50" />
      <div className="relative bg-white rounded-2xl w-full max-w-lg overflow-hidden">
        <div className="relative h-48 bg-gray-200">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="500px"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="px-6 pb-6 text-center -mt-10">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#006D33] flex items-center justify-center mb-4 relative z-10">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Menu Berhasil Ditambahkan</h3>
          <p className="text-gray-500 mb-8">Menu telah ditambahkan ke keranjang!</p>
          <Link href="/customer/keranjang" className="block w-full bg-[#006D33] hover:bg-[#005228] text-white font-semibold py-3 rounded-lg transition-colors mb-3 text-center">
            Lihat Keranjang
          </Link>
          <button
            onClick={onClose}
            className="w-full border-2 border-[#006D33] text-[#006D33] font-semibold py-3 rounded-lg hover:bg-[#006D33] hover:text-white transition-colors"
          >
            Kembali Belanja
          </button>
        </div>
      </div>
    </div>
  );
}
