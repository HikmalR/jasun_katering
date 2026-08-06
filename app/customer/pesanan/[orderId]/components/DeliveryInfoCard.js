export default function DeliveryInfoCard({ orderData }) {
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const deliveryAddress = orderData.delivery?.address || "Alamat belum tersedia";
  const deliveryDate = orderData.delivery?.date;
  const deliveryTime = orderData.delivery?.time || "Belum ditentukan";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Informasi Pengiriman</h3>

      <div className="space-y-5">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-xs font-semibold text-gray-600 uppercase">Alamat</span>
          </div>
          <p className="text-base text-gray-900 leading-relaxed ml-7">{deliveryAddress}</p>
        </div>

        <div className="h-px bg-gray-200"></div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs font-semibold text-gray-600 uppercase">Waktu Pengiriman</span>
          </div>
          <p className="text-base text-gray-900 ml-7">
            {formatDate(deliveryDate)}, {deliveryTime}
          </p>
        </div>
      </div>
    </div>
  );
}
