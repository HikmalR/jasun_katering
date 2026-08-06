export default function OrderSummary({ orderData }) {
  if (!orderData) return null;

  const formatCurrency = (value) => {
    if (typeof value !== "number") return "Rp 0";
    return `Rp ${(value / 1000).toFixed(0)}k`;
  };

  const formatCurrencyFull = (value) => {
    if (typeof value !== "number") return "Rp 0";
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const items = orderData.items || [];
  const delivery = orderData.delivery || {};
  const payment = orderData.payment || {};

  const totalAmount = payment.totalAmount || 0;
  const dpAmount = payment.dpAmount || 0;
  const remainingAmount = payment.remainingAmount || 0;

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      `Halo, saya ingin menanyakan tentang pesanan #${orderData.orderNumber}`
    );
    window.open(`https://wa.me/6282299104029?text=${message}`, "_blank");
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Ringkasan Pesanan</h2>

      <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
        {items.map((item, index) => (
          <div key={index} className="flex gap-3">
            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
              <img
                src={item.image || "/png/avatar-placeholder.png"}
                alt={item.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "/png/avatar-placeholder.png";
                }}
              />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-sm mb-1 leading-tight">
                {item.name}
              </h3>
              <p className="text-xs text-gray-600 mb-2">
                {item.quantity} {item.unit || "porsi"} • {formatCurrencyFull(item.price)}/{item.unit || "pax"}
              </p>
              <p className="text-sm font-bold text-[#006D33]">
                {formatCurrencyFull(item.quantity * item.price)}
              </p>
              {item.notes && (
                <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-xs font-semibold text-yellow-800 mb-1">Catatan:</p>
                  <p className="text-xs text-yellow-900 italic">&quot;{item.notes}&quot;</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
        <div>
          <div className="flex items-start gap-2 mb-2">
            <svg
              className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-700 uppercase mb-1">
                Tanggal Acara
              </p>
              <p className="text-sm text-gray-900 font-medium">
                {formatDate(delivery.date)}
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-start gap-2 mb-2">
            <svg
              className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-700 uppercase mb-1">
                Waktu Pengantaran
              </p>
              <p className="text-sm text-gray-900 font-medium">
                {delivery.time || "-"} WIB
              </p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-start gap-2">
            <svg
              className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <div className="flex-1">
              <p className="text-xs font-semibold text-gray-700 uppercase mb-1">
                Lokasi
              </p>
              <p className="text-sm text-gray-900 leading-relaxed">
                {delivery.address || "-"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-700">
          <span className="text-sm">Subtotal Item</span>
          <span className="font-semibold text-sm">
            {formatCurrencyFull(totalAmount - 10000)}
          </span>
        </div>

        <div className="flex justify-between text-gray-700">
          <span className="text-sm">Biaya Layanan</span>
          <span className="font-semibold text-sm">Rp 10.000</span>
        </div>

        <div className="flex justify-between text-gray-700 pt-2 border-t border-gray-200">
          <span className="text-sm">Total Pesanan</span>
          <span className="font-semibold text-sm">
            {formatCurrencyFull(totalAmount)}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-700">DP Dibayar</span>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-green-600">
              {formatCurrencyFull(dpAmount)}
            </span>
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          </div>
        </div>

        <div className="flex justify-between pt-3 border-t border-gray-200">
          <span className="font-bold text-gray-900">Sisa Pelunasan</span>
          <span className="font-bold text-lg text-[#006D33]">
            {formatCurrencyFull(remainingAmount)}
          </span>
        </div>

        <p className="text-xs text-gray-500 italic leading-relaxed">
          *Akan ditambah dokumentasi proses memasak sebelum dan sesudah pengiriman dimulai
        </p>
      </div>

      <button
        onClick={handleWhatsAppContact}
        className="w-full bg-white border-2 border-[#006D33] text-[#006D33] font-semibold py-3 rounded-lg hover:bg-[#006D33] hover:text-white transition-colors flex items-center justify-center gap-2"
      >
        <span>Hubungi Kami (WhatsApp)</span>
      </button>
    </div>
  );
}
