import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-black h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000')",
          filter: "brightness(0.6)",
        }}
      />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Katering Lezat untuk <br />
          <span className="text-[#FFE600]">Setiap Acara Anda</span>
        </h1>
        
        <p className="text-base md:text-lg text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Pesan mudah, cepat dan terpercaya. Jasun Katering siap melayani acara pernikahan, seminar, dan pesta keluarga dengan cita rasa otentik.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/pesan"
            className="bg-[#FFE600] text-black px-8 py-3 rounded-full font-semibold hover:bg-[#e6cf00] transition-colors w-full sm:w-auto text-center"
          >
            Pesan Sekarang
          </Link>
          <Link
            href="/menu"
            className="bg-transparent text-white border-2 border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition-colors w-full sm:w-auto text-center"
          >
            Lihat Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
