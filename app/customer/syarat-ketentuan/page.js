"use client";

import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";

export default function SyaratKetentuanPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded flex items-center justify-center">
                <img src="/png/logo.png" alt="Logo" className="w-8 h-8" />
              </div>
              <span className="font-semibold text-lg text-[#006D33]">Jasun Katering</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#006D33] mb-12">
            Syarat dan Ketentuan
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section className="bg-white rounded-xl p-8 shadow-sm">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#FFE600] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-gray-900">01</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">Ketentuan Umum</h2>
                    <p className="text-gray-700 leading-relaxed">
                      Jasun Katering adalah platform kuliner digital yang menghubungkan cita rasa tradisional Jawa dan Sunda dengan akses modern. Dengan menggunakan layanan kami, Anda menyetujui untuk terikat dengan syarat dan ketentuan yang berlaku. Harap membaca dengan saksama sebelum melakukan pemesanan.
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-xl p-8 shadow-sm">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#FFE600] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-gray-900">02</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">Proses Pemesanan</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Pesanan diproses melalui website. Pastikan detail menu, tanggal acara, lokasi pengiriman, dan jumlah porsi sudah sesuai sebelum konfirmasi. Kami tidak bertanggung jawab atas kesalahan pemilihan menu setelah pesanan masuk fase produksi.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Konfirmasi pesanan akan dikirim melalui WhatsApp atau email terdaftar. Pastikan Anda memberikan informasi kontak yang valid dan aktif.
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-xl p-8 shadow-sm">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#FFE600] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-gray-900">03</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">Pembayaran</h2>
                    <div className="bg-[#FFF8DC] border-l-4 border-[#FFE600] p-6 rounded-r-lg mb-4">
                      <h3 className="font-bold text-gray-900 mb-2">Kebijakan DP (Down Payment):</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start gap-2">
                          <span className="text-[#006D33] mt-1">•</span>
                          <span>Minimal DP <strong>10% dari total nilai pesanan</strong> harus dibayarkan setelah pesanan dikonfirmasi.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#006D33] mt-1">•</span>
                          <span>Pelunasan wajib diselesaikan <strong>maksimal 24 jam sebelum jadwal pengiriman.</strong></span>
                        </li>
                      </ul>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Pembayaran dapat dilakukan melalui Transfer Bank BCA (No. Rekening: 8820394851 a.n. Jasun Katering) 
                      atau QRIS. Pesanan akan diproses setelah pembayaran DP dikonfirmasi oleh tim kami melalui verifikasi 
                      bukti transfer yang Anda unggah.
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-xl p-8 shadow-sm">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#FFE600] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-gray-900">04</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">Pembatalan & Perubahan</h2>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <p className="text-gray-700">Perubahan menu atau porsi <strong>masih dapat dilakukan hingga H-1 sebelum acara.</strong></p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <p className="text-gray-700">Pembatalan penuh (pengembalian DP) <strong>hanya berlaku jika dilakukan maksimal H-10.</strong></p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </div>
                        <p className="text-gray-700">Pembatalan di bawah H-3 <strong>akan dikenakan potongan biaya administrasi 50% dari DP.</strong></p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                  <div className="relative h-64">
                    <Image
                      src="/png/konten jasun prasmanan.png"
                      alt="Jasun Katering"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-white text-lg font-semibold leading-relaxed">
                        Melayani Dengan Hati, Memasak Dengan Tradisi
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-4">Siap Memesan?</h3>
                  <p className="text-sm text-gray-600 mb-6">
                    Nikmati cita rasa tradisional Jawa dan Sunda untuk acara spesial Anda.
                  </p>

                  <Link
                    href="/customer"
                    className="w-full mt-6 bg-[#006D33] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#005228] transition-colors flex items-center justify-center"
                  >
                    Kembali ke Beranda
                  </Link>

                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
