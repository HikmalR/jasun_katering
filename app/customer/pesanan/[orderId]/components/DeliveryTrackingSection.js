import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ref, update, onValue } from "firebase/database";
import { database } from "@/lib/firebase";

export default function DeliveryTrackingSection({ orderData, orderId }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [courier, setCourier] = useState(orderData?.delivery?.courier || null);

  useEffect(() => {
    if (!orderId) return;

    const courierRef = ref(database, `orders/${orderId}/delivery/courier`);
    const unsubscribe = onValue(courierRef, (snapshot) => {
      if (snapshot.exists()) {
        setCourier(snapshot.val());
      } else {
        setCourier(null);
      }
    });

    return () => unsubscribe();
  }, [orderId]);

  if (!orderData.delivery || !orderData.delivery.status) return null;

  const deliveryStatus = orderData.delivery.status;
  const isReadyToShip = deliveryStatus === "ready_to_ship";
  const isInTransit = deliveryStatus === "in_transit";
  const isDelivered = deliveryStatus === "delivered";

  const handleConfirmDelivery = async () => {
    if (!confirm("Konfirmasi bahwa pesanan telah Anda terima?")) return;

    try {
      setConfirming(true);
      const orderRef = ref(database, `orders/${orderId}`);
      const updates = {
        "delivery/status": "delivered",
        "status": "delivered",
        "deliveredAt": new Date().toISOString(),
        "updatedAt": new Date().toISOString(),
      };

      await update(orderRef, updates);
      alert("Terima kasih! Pesanan telah dikonfirmasi diterima. Silakan berikan review Anda.");
      router.push(`/customer/pesanan/${orderId}/review`);
    } catch (error) {
      console.error("Error confirming delivery:", error);
      alert("Gagal mengkonfirmasi penerimaan. Silakan coba lagi atau hubungi admin.");
      setConfirming(false);
    }
  };

  const formatTime = (timeString) => {
    if (!timeString) return "-";
    return timeString + " WIB";
  };

  const getStatusBadge = () => {
    if (isReadyToShip) {
      return (
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 border border-yellow-300 rounded-full">
          <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
          <span className="text-sm font-bold text-yellow-800">SIAP DIKIRIM</span>
        </div>
      );
    }
    if (isInTransit) {
      return (
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 border border-green-300 rounded-full">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm font-bold text-green-800">DALAM PENGIRIMAN</span>
        </div>
      );
    }
    if (isDelivered) {
      return (
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 border border-blue-300 rounded-full">
          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-sm font-bold text-blue-800">TERKIRIM</span>
        </div>
      );
    }
  };

  const getStatusMessage = () => {
    if (isReadyToShip) {
      return "Pesanan Anda sedang disiapkan untuk dikirim";
    }
    if (isInTransit) {
      return "Pesanan Anda Sedang Dikirim";
    }
    if (isDelivered) {
      return "Pesanan Anda Telah Sampai";
    }
    return "Status pengiriman pesanan Anda";
  };

  const getKurirMessage = () => {
    if (isReadyToShip) {
      return "Kurir kami sedang memenuhi pesanan anda. Mohon siapkan penerimaan pesanan.";
    }
    return "";
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
      <div className="mb-6">
        {getStatusBadge()}
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-2">{getStatusMessage()}</h2>
      <p className="text-gray-600 mb-6">{getKurirMessage()}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-gray-50 rounded-xl p-6 h-40 flex items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-600 uppercase mb-1">Waktu Mulai Pengiriman</p>
              <p className="text-xl font-bold text-gray-900">
                {orderData.delivery.startTime ? formatTime(orderData.delivery.startTime) : "-"}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 h-40 flex items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-600 uppercase mb-1">Estimasi Waktu Sampai</p>
              <p className="text-xl font-bold text-gray-900">
                {orderData.delivery.estimatedArrival ? formatTime(orderData.delivery.estimatedArrival) : "-"}
              </p>
            </div>
          </div>
        </div>

        {courier && courier.name ? (
          <div className="bg-[#006D33] rounded-xl p-6 text-white md:col-span-1 h-56 flex flex-col justify-between overflow-hidden">
            <div>
              <p className="text-xs text-green-100 uppercase mb-2">INFORMASI KURIR</p>
              <p className="text-2xl font-bold mb-1">{courier.name}</p>
              <p className="text-sm text-green-100">{courier.vehicle || "-"}</p>
            </div>
            {courier.phone && (
              <a
                href={`https://wa.me/${courier.phone.replace(/[^0-9]/g, "").replace(/^0/, "62")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white text-[#006D33] rounded-lg hover:bg-green-50 transition-colors font-semibold"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Hubungi Kurir (WhatsApp)
              </a>
            )}
          </div>
        ) : (
          <div className="bg-[#006D33] rounded-xl p-6 text-white md:col-span-1 h-40 flex items-center justify-center overflow-hidden">
            <div className="text-center">
              <p className="text-sm text-green-100">Informasi kurir akan tersedia saat pengiriman dimulai</p>
            </div>
          </div>
        )}
      </div>

      {orderData.delivery.proofUrl && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <svg className="w-5 h-5 text-[#006D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Bukti Pengiriman
            </h3>
            {orderData.delivery.proofUploadedAt && (
              <p className="text-sm text-gray-600">
                Diunggah pukul {formatTime(orderData.delivery.proofUploadedAt)}
              </p>
            )}
          </div>
          <div className="rounded-xl overflow-hidden border border-gray-200">
            <img
              src={orderData.delivery.proofUrl}
              alt="Bukti Pengiriman"
              className="w-full h-auto"
            />
          </div>
        </div>
      )}

      {orderData.delivery.notes && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-sm font-semibold text-blue-900 mb-1">Catatan Pengiriman</p>
              <p className="text-sm text-blue-800">{orderData.delivery.notes}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-center gap-2 text-gray-600 mb-6">
          <svg className="w-5 h-5 text-[#006D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm">
            Butuh Bantuan?{" "}
            <a
              href="https://wa.me/6282299104029"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#006D33] hover:underline font-semibold"
            >
              Hubungi Admin
            </a>
          </span>
        </div>

        {isInTransit && (
          <button
            onClick={handleConfirmDelivery}
            disabled={confirming}
            className="w-full py-4 bg-[#006D33] text-white rounded-lg hover:bg-[#005228] transition-colors font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {confirming ? "Memproses..." : "Pesanan Diterima"}
          </button>
        )}
      </div>
    </div>
  );
}
