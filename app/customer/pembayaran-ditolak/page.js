"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ref, get } from "firebase/database";
import { database } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const dynamic = 'force-dynamic';

function PembayaranDitolakContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading: authLoading } = useAuth();
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);

  const orderId = searchParams.get("orderId");
  const type = searchParams.get("type");

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/customer/masuk");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (orderId && user) {
      fetchOrderData();
    }
  }, [orderId, user]);

  const fetchOrderData = async () => {
    try {
      setLoading(true);
      const orderRef = ref(database, `orders/${orderId}`);
      const snapshot = await get(orderRef);

      if (!snapshot.exists()) {
        alert("Pesanan tidak ditemukan");
        router.push("/customer/pesanan");
        return;
      }

      const order = snapshot.val();

      if (order.userId !== user.uid) {
        alert("Anda tidak memiliki akses ke pesanan ini");
        router.push("/customer/pesanan");
        return;
      }

      const isDpRejected = order.payment?.dpPayment?.status === "rejected";
      const isFullRejected = order.payment?.fullPayment?.status === "rejected";

      if (type === "dp" && !isDpRejected) {
        router.push(`/customer/pesanan/${orderId}`);
        return;
      }

      if (type === "pelunasan" && !isFullRejected) {
        router.push(`/customer/pesanan/${orderId}`);
        return;
      }

      setOrderData(order);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching order:", error);
      alert("Gagal memuat data pesanan");
      router.push("/customer/pesanan");
    }
  };

  const getRejectionData = () => {
    if (type === "dp") {
      return {
        title: "Pembayaran DP Ditolak",
        subtitle: "Mohon maaf, bukti pembayaran DP Anda tidak dapat kami verifikasi.",
        reason: orderData?.payment?.dpPayment?.rejectionReason || "Bukti pembayaran tidak valid",
        rejectedAt: orderData?.payment?.dpPayment?.rejectedAt,
        uploadUrl: `/customer/pembayaran-dp?orderId=${orderId}&reupload=true`,
      };
    } else {
      return {
        title: "Pelunasan Ditolak",
        subtitle: "Mohon maaf, bukti pelunasan Anda tidak dapat kami verifikasi.",
        reason: orderData?.payment?.fullPayment?.rejectionReason || "Bukti pembayaran tidak valid",
        rejectedAt: orderData?.payment?.fullPayment?.rejectedAt,
        uploadUrl: `/customer/pembayaran-pelunasan?orderId=${orderId}&reupload=true`,
      };
    }
  };

  const handleContactAdmin = () => {
    const whatsappNumber = "6281234567890";
    const message = `Halo Admin, pembayaran ${type === "dp" ? "DP" : "pelunasan"} saya untuk pesanan #${orderData.orderNumber} ditolak. Mohon bantuan.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat...</p>
        </div>
      </div>
    );
  }

  if (!orderData || !type) return null;

  const rejectionData = getRejectionData();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF5]">
      <Header />

      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="max-w-xl w-full">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <div className="absolute inset-0 bg-red-100 rounded-full animate-ping opacity-75"></div>
                <div className="relative w-16 h-16 bg-red-500 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {rejectionData.title}
              </h1>
              <p className="text-gray-600">
                {rejectionData.subtitle}
              </p>
            </div>

            <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <p className="text-sm font-bold text-red-900 uppercase mb-1">Catatan Admin</p>
                  <p className="text-sm text-red-800">{rejectionData.reason}</p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <p className="text-sm text-gray-600 uppercase mb-2">Status Pesanan</p>
              <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Order #{orderData.orderNumber || orderId.slice(0, 8).toUpperCase()}</p>
                  <p className="text-gray-900 font-semibold">
                    {type === "dp" ? "Pembayaran DP" : "Pelunasan"}
                  </p>
                </div>
                <span className="px-4 py-2 bg-red-100 text-red-700 text-sm font-bold rounded-lg">
                  REJECTED
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <Link
                href={rejectionData.uploadUrl}
                className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-[#006D33] text-white rounded-lg hover:bg-[#005228] transition-colors font-bold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                Unggah Ulang Bukti Pembayaran
              </Link>

              <button
                onClick={handleContactAdmin}
                className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
              >
                <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Hubungi Admin
              </button>
            </div>

            <div className="mt-8 text-center">
              <Link href="/customer" className="inline-flex items-center gap-2 text-gray-600 hover:text-[#006D33] transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function PembayaranDitolakPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat...</p>
        </div>
      </div>
    }>
      <PembayaranDitolakContent />
    </Suspense>
  );
}
