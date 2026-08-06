"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function KebijakanPrivasiPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
          <h1 className="text-4xl font-bold text-green-700 mb-8 border-b-4 border-yellow-400 pb-2 inline-block">
            KEBIJAKAN PRIVASI
          </h1>

          <section className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 font-bold">
                1
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Pendahuluan</h2>
            </div>
            <p className="text-gray-700 leading-relaxed ml-11">
              Selamat datang di Jasun Katering. Kami sangat menghargai privasi Anda dan berkomitmen untuk 
              melindungi data pribadi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, 
              menggunakan, dan melindungi informasi Anda saat Anda menggunakan layanan pemesanan katering kami 
              melalui platform website.
            </p>
          </section>

          <section className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 font-bold">
                2
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Data yang Kami Kumpulkan</h2>
            </div>
            <p className="text-gray-700 leading-relaxed ml-11 mb-4">
              Kami mengumpulkan informasi yang Anda berikan secara langsung kepada kami, termasuk namun tidak 
              terbatas pada:
            </p>
            <ul className="space-y-2 ml-11">
              <li className="flex items-start gap-2 text-gray-700">
                <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="#006D33" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Informasi Identitas: Nama lengkap dan alamat pengiriman acara.</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="#006D33" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Informasi Kontak: Alamat email dan nomor telepon/WhatsApp.</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <svg className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" fill="#006D33" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Detail Pesanan: Riwayat katering, preferensi makanan, dan instruksi khusus.</span>
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 font-bold">
                3
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Cara Kami Menggunakan Data Anda</h2>
            </div>
            <p className="text-gray-700 leading-relaxed ml-11">
              Data yang kami kumpulkan digunakan untuk memproses pesanan Anda, mengirimkan konfirmasi 
              pengiriman, mengelola akun Anda, dan memberikan layanan pelanggan yang optimal.
            </p>
          </section>

          <section className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 font-bold">
                4
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Penyimpanan & Keamanan Data</h2>
            </div>
            <p className="text-gray-700 leading-relaxed ml-11">
              Kami menerapkan standar keamanan teknis dan organisasi untuk melindungi data pribadi Anda 
              dari akses tidak sah, pengungkapan, atau modifikasi. Pembayaran dilakukan melalui Transfer Bank BCA 
              atau QRIS dengan mengunggah bukti pembayaran. Bukti pembayaran Anda disimpan dengan aman untuk 
              keperluan verifikasi dan pencatatan transaksi.
            </p>
          </section>

          <section className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 font-bold">
                5
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Berbagi Data dengan Pihak Ketiga</h2>
            </div>
            <p className="text-gray-700 leading-relaxed ml-11">
              Kami tidak menjual atau menyewakan data pribadi Anda kepada pihak ketiga. Kami hanya membagikan 
              data dengan karyawan pengiriman untuk keperluan pengiriman pesanan Anda ke lokasi tujuan.
            </p>
          </section>

          <section className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 font-bold">
                6
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Hak Pengguna</h2>
            </div>
            <p className="text-gray-700 leading-relaxed ml-11">
              Anda memiliki hak untuk mengakses, memperbarui, atau meminta penghapusan data pribadi Anda kapan 
              saja melalui pengaturan profil atau dengan menghubungi tim dukungan kami secara langsung.
            </p>
          </section>

          <section className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 font-bold">
                7
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Cookie & Teknologi Pelacakan</h2>
            </div>
            <p className="text-gray-700 leading-relaxed ml-11">
              Situs kami menggunakan cookie untuk meningkatkan pengalaman navigasi Anda. Cookie membantu kami 
              mengingat preferensi Anda dan memahami bagaimana Anda berinteraksi dengan layanan kami untuk 
              perbaikan di masa mendatang.
            </p>
          </section>

          <section className="mb-8">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 font-bold">
                8
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Perubahan Kebijakan Privasi</h2>
            </div>
            <p className="text-gray-700 leading-relaxed ml-11">
              Kami dapat memperbarui kebijakan ini dari waktu ke waktu.
            </p>
          </section>

          <section className="mb-10">
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900 font-bold">
                9
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Kontak untuk Pertanyaan Privasi</h2>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 ml-11">
              <p className="text-gray-700 mb-4">
                Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini, silakan hubungi kami melalui:
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-900 font-medium">jasunkatering@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <span className="text-gray-900 font-medium">+62 822-9910-4029</span>
                </div>
              </div>
            </div>
          </section>

          <div className="flex justify-center pt-8 border-t border-gray-200">
            <Link
              href="/customer"
              className="px-8 py-3 bg-[#006D33] text-white rounded-lg font-semibold hover:bg-green-700 transition-colors text-center"
            >
              Kembali ke Beranda
            </Link>
          </div>

          <div className="mt-6 text-center text-gray-500 text-sm">
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
