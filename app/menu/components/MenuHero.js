import Link from "next/link";

export default function MenuHero() {
  return (
    <section className="bg-[#FFE600] pt-16 pb-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm mb-4">
          <Link href="/" className="text-[#006D33] hover:underline">Beranda</Link>
          <span className="text-[#006D33]">›</span>
          <span className="text-[#006D33] font-medium">Menu</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl font-bold text-[#006D33] mb-4">Menu Kami</h1>
            <p className="text-gray-700 text-lg">
              Pilih menu sesuai kebutuhan acara Anda. Kami menyediakan berbagai pilihan hidangan Nusantara yang autentik dan higenis.
            </p>
          </div>
          
          <div className="hidden lg:block">
            <img src="/menu-icon.svg" alt="Menu" className="w-48 h-48" />
          </div>
        </div>
      </div>
    </section>
  );
}
