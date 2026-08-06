export default function PaymentSummaryCard({ orderData }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const subtotal = orderData.payment?.subtotal || 0;
  const ppn = orderData.payment?.ppn || subtotal * 0.1;
  const totalAmount = orderData.payment?.totalAmount || subtotal + ppn;
  const dpAmount = orderData.payment?.dpAmount || totalAmount * 0.1;
  const remainingAmount = orderData.payment?.remainingAmount || totalAmount - dpAmount;

  const dpStatus = orderData.payment?.dpPayment?.status;
  const dpPaidAt = orderData.payment?.dpPayment?.verifiedAt || orderData.payment?.dpPayment?.paidAt;
  const dpProofUrl = orderData.payment?.dpPayment?.proofUrl;
  
  const fullPaymentStatus = orderData.payment?.fullPayment?.status;
  const fullPaidAt = orderData.payment?.fullPayment?.verifiedAt || orderData.payment?.fullPayment?.paidAt;
  const fullProofUrl = orderData.payment?.fullPayment?.proofUrl;

  const getDpBadge = () => {
    if (dpStatus === "verified") {
      return <span className="px-3 py-1 bg-[#006D33] text-white text-xs font-bold rounded">LUNAS</span>;
    }
    if (dpStatus === "uploaded" || dpStatus === "awaiting_verification") {
      return <span className="px-3 py-1 bg-yellow-400 text-gray-900 text-xs font-bold rounded">MENUNGGU</span>;
    }
    return <span className="px-3 py-1 bg-gray-300 text-gray-700 text-xs font-bold rounded">BELUM BAYAR</span>;
  };

  const getFullPaymentBadge = () => {
    if (fullPaymentStatus === "verified") {
      return <span className="px-3 py-1 bg-[#006D33] text-white text-xs font-bold rounded">LUNAS</span>;
    }
    if (fullPaymentStatus === "uploaded" || fullPaymentStatus === "awaiting_verification") {
      return <span className="px-3 py-1 bg-yellow-400 text-gray-900 text-xs font-bold rounded">MENUNGGU</span>;
    }
    return <span className="px-3 py-1 bg-gray-300 text-gray-700 text-xs font-bold rounded">BELUM BAYAR</span>;
  };

  const showPaymentButton = orderData.status === "pending_full" || 
    (orderData.status === "awaiting_full_verification" && fullPaymentStatus !== "verified");

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Rincian Pembayaran</h3>

      <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="text-gray-900">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Biaya Layanan</span>
          <span className="text-gray-900">{formatCurrency(ppn)}</span>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-200">
        <span className="text-base font-semibold text-gray-900">Total Akhir</span>
        <span className="text-2xl font-bold text-green-700">{formatCurrency(totalAmount)}</span>
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-900">DP (DOWN PAYMENT - 10%)</span>
              {getDpBadge()}
            </div>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-600">Dibayar {formatDate(dpPaidAt)}</span>
            <span className="text-lg font-bold text-gray-900">{formatCurrency(dpAmount)}</span>
          </div>
          {dpProofUrl && (
            <a
              href={dpProofUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="flex items-center justify-center gap-2 w-full px-3 py-2 mt-2 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Bukti DP
            </a>
          )}
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-900">PELUNASAN</span>
              {getFullPaymentBadge()}
            </div>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-600">
              {fullPaidAt ? `Dibayar ${formatDate(fullPaidAt)}` : "Belum dibayar"}
            </span>
            <span className="text-lg font-bold text-gray-900">{formatCurrency(remainingAmount)}</span>
          </div>
          {fullProofUrl && (
            <a
              href={fullProofUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="flex items-center justify-center gap-2 w-full px-3 py-2 mt-2 bg-white border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Bukti Pelunasan
            </a>
          )}
        </div>
      </div>

      {showPaymentButton && (
        <a
          href={`/customer/pembayaran-pelunasan?orderId=${orderData.orderId || orderData.id}`}
          className="block w-full py-4 bg-[#006D33] text-white text-center rounded-lg hover:bg-[#005228] transition-colors font-bold mb-4"
        >
          PEMBAYARAN LUNAS
        </a>
      )}

        </div>
  );
}
