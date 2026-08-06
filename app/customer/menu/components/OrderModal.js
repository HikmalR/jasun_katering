"use client";

import Image from "next/image";

export default function OrderModal({ item, quantity, setQuantity, onAddToCart, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="fixed inset-0 bg-black/50" />
      <div className="relative bg-white rounded-2xl w-full max-w-lg overflow-hidden">
        <div className="relative h-52 bg-gray-200">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="500px"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
          >
            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
          <p className="text-lg mb-6">
            <span className="font-bold text-[#006D33]">Rp {item.price.toLocaleString('id-ID')}</span>
            <span className="text-gray-500 ml-1"> / {item.unit}</span>
          </p>

          <div className="bg-gray-100 rounded-xl p-4 flex justify-between items-center mb-6">
            <span className="font-medium text-gray-700">Jumlah Pesanan</span>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(q => Math.max(item.minOrder, q - 1))}
                className="w-10 h-10 rounded-full border-2 border-[#006D33] bg-white flex items-center justify-center text-[#006D33] hover:bg-[#006D33]/10 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <span className="text-2xl font-bold text-gray-900 min-w-[40px] text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 rounded-full bg-[#006D33] flex items-center justify-center text-white hover:bg-[#005228] transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>

          <hr className="mb-6 border-gray-200" />

          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-600">Total Pembayaran</span>
            <span className="text-2xl font-bold text-[#006D33]">
              Rp {(item.price * quantity).toLocaleString('id-ID')}
            </span>
          </div>

          <button
            onClick={onAddToCart}
            className="w-full bg-[#006D33] hover:bg-[#005228] text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Tambah ke Keranjang
          </button>
        </div>
      </div>
    </div>
  );
}
