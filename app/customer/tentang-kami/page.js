import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function TentangKami() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-r from-black/60 to-black/40">
          <div className="absolute inset-0 -z-10">
            <img 
              src="/png/kontenfotodashboard.jpg" 
              alt="Jasun Katering" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center text- z-10">
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-[#006D33] font-semibold mb-4 tracking-wider">TENTANG KAMI</p>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Dari Dapur Rumahan untuk Setiap Momen Istimewa
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Jasun (Jawa Sunda) Katering lahir dari kecintaan pada masakan rumahan yang diolah dengan sepenuh hati. 
                    Berjalan hampir 5 tahun, usaha ini dimulai dan terus dijaga langsung oleh sang pemilik, 
                    yang turun tangan sendiri di setiap pesanan katering mulai dari menyiapkan bumbu sehari sebelumnya, 
                    berbelanja bahan baku, hingga memastikan proses memasak berjalan sesuai standar rasa yang konsisten.
                  </p>
                  <p>
                    Nama "Jawa Sunda" mencerminkan filosofi dapur kami, memadukan cita rasa dua budaya kuliner yang kaya, 
                    disajikan dalam berbagai pilihan mulai dari nasi kotak, prasmanan, aneka jajanan pasar dan makanan ringan, hingga minuman. 
                    Kami telah melayani beragam acara, mulai dari hajatan, pernikahan, 
                    hingga pesanan rutin untuk kantor dan instansi seperti puskesmas.
                  </p>
                  <p>
                    Selama ini, sebagian besar pelanggan datang dari mulut ke mulut 
                    kepercayaan yang tumbuh dari pengalaman nyata pelanggan yang puas. 
                    Kami percaya kepercayaan itu harus terus dijaga, karena itu di setiap pesanan besar, kami membiasakan diri mengirimkan bukti dokumentasi saat berbelanja dan memasak, 
                    agar pelanggan merasa yakin pesanannya benar-benar sedang disiapkan dengan baik bukan sekadar janji.
                  </p>
                  <p>
                    Kini, Jasun Katering melangkah lebih jauh dengan menghadirkan layanan pemesanan digital, 
                    agar pelanggan dapat memesan, memantau progres pesanan, dan bertransaksi dengan lebih mudah, transparan, dan tanpa perlu khawatir 
                    sama seperti pengalaman personal yang selama ini kami jaga secara langsung.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="/png/konten jasun prasmanan.png" 
                  alt="Chef Jasun Katering" 
                  className="w-full h-[500px] object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg border-l-4 border-[#006D33] shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#006D33] flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-[#006D33]">Visi</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  "Menjadi usaha katering rumahan terpercaya yang menghadirkan cita rasa Jawa Sunda otentik dengan pelayanan yang jujur, 
                  transparan, dan mengutamakan kepuasan pelanggan di setiap acara."
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg border-l-4 border-[#FFE600] shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#FFE600] flex items-center justify-center">
                    <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Misi</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  "Menyajikan masakan berkualitas dengan bahan segar yang diawasi langsung oleh pemilik, 
                  menjaga kepercayaan pelanggan lewat transparansi proses, 
                  serta memberikan pelayanan yang fleksibel dan mudah diakses untuk berbagai jenis acara."
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Mengapa <span className="text-[#FFE600]">Memilih Kami?</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#006D33]/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#006D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Bahan Segar & Berkualitas</h3>
                <p className="text-gray-600 leading-relaxed">
                  Kami hanya menggunakan bahan pilihan segar yang berkualitas tinggi untuk 
                  setiap hidangan yang kami sajikan.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#006D33]/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#006D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Higienis & Halal</h3>
                <p className="text-gray-600 leading-relaxed">
                  Proses memasak yang higienis dan bahan halal adalah prioritas utama 
                  dalam setiap mengolah hidangan kami.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#006D33]/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#006D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Pengiriman Tepat Waktu</h3>
                <p className="text-gray-600 leading-relaxed">
                  Kami memastikan setiap pesanan tiba dengan tepat waktu dan dalam kondisi 
                  terbaik di lokasi acara Anda.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#006D33]/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#006D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Harga Bersahabat</h3>
                <p className="text-gray-600 leading-relaxed">
                  Kami menawarkan paket katering dengan harga terjangkau tanpa 
                  mengurangi kualitas dan cita rasa yang lezat.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Galeri Momen</h2>
                <p className="text-gray-600">Beberapa kesenangan yang telah kami hadirkan</p>
              </div>
              <Link href="/galeri" className="text-[#006D33] font-semibold hover:underline">
                Lihat Semua →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img 
                  src="/png/kontenfoto (1).jpg" 
                  alt="Hidangan Nasi Tumpeng" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img 
                  src="/png/kontenfoto (2).jpg" 
                  alt="Snack Box Tradisional" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img 
                  src="/png/kontenfotodashboard.jpg" 
                  alt="Prasmanan Buffet" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img 
                  src="/png/konten jasun prasmanan.png" 
                  alt="Menu Spesial Daging" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img 
                  src="/png/nasikotakjasun2.jpeg" 
                  alt="Kue Tradisional" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img 
                  src="/png/katering jasun.jpeg" 
                  alt="Paket Nasi Kotak" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-[#006D33] to-[#005228]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Siap Menghadirkan Kelezatan di Acara Anda?
            </h2>
            <p className="text-white/90 mb-8 text-lg">
              Pesan sekarang dan biarkan kami membuat acara Anda berkesan dengan 
              kelezatan yang tak terlupakan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/customer/menu"
                className="bg-[#FFE600] text-gray-900 px-8 py-3 rounded-full font-semibold hover:bg-[#FFD700] transition-colors"
              >
                Lihat Menu
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
