export default function HowToOrder() {
  const steps = [
    {
      number: 1,
      title: "Daftar/Masuk",
      description: "Buat akun baru atau masuk ke akun Anda untuk memulai pesanan.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      number: 2,
      title: "Pilih Menu",
      description: "Telusuri menu kami dan pilih hidangan yang sesuai untuk acara Anda.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
          <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      number: 3,
      title: "Konfirmasi & DP",
      description: "Konfirmasi pesanan Anda dan lakukan pembayaran DP untuk mengamankan booking.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
          <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      number: 4,
      title: "Pesanan Dikirim",
      description: "Pesanan akan dikirim tepat waktu sesuai jadwal acara Anda.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
          <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-16 bg-[#FFE600]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Cara Memesan</h2>
          <p className="text-black/80 max-w-2xl mx-auto">
            Empat langkah mudah untuk menghadirkan kelezatan Jasun Katering di acara Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#006D33] rounded-full flex items-center justify-center shadow-lg">
                  {step.icon}
                </div>
              </div>
              <div className="text-2xl font-bold text-black mb-2">{step.number}. {step.title}</div>
              <p className="text-black/80">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
