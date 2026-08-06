"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ref, onValue, get } from "firebase/database";
import { database } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProgressStepper from "./components/ProgressStepper";
import DocumentationSection from "./components/DocumentationSection";
import OrderSummary from "./components/OrderSummary";
import DeliveryTrackingSection from "./components/DeliveryTrackingSection";
import CompletedOrderReview from "./components/CompletedOrderReview";
import PaymentSummaryCard from "./components/PaymentSummaryCard";
import DeliveryInfoCard from "./components/DeliveryInfoCard";

export default function OrderDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { user, loading: authLoading } = useAuth();
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const orderId = params.orderId;

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/customer/masuk");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!orderId || !user) return;

    const loadOrderData = async () => {
      try {
        setLoading(true);
        const orderRef = ref(database, `orders/${orderId}`);
        const snapshot = await get(orderRef);

        if (!snapshot.exists()) {
          setError("Pesanan tidak ditemukan");
          setLoading(false);
          return;
        }

        const order = snapshot.val();

        if (order.userId !== user.uid) {
          setError("Anda tidak memiliki akses ke pesanan ini");
          setLoading(false);
          return;
        }

        setOrderData(order);
        setError(null);
        setLoading(false);
      } catch (err) {
        console.error("Error loading order:", err);
        setError("Gagal memuat data pesanan");
        setLoading(false);
      }
    };

    loadOrderData();
  }, [orderId, user]);

  useEffect(() => {
    if (!orderId || !user) return;

    const orderRef = ref(database, `orders/${orderId}`);
    const unsubscribe = onValue(orderRef, (snapshot) => {
      if (snapshot.exists()) {
        const order = snapshot.val();
        if (order.userId === user.uid) {
          setOrderData(order);

          if (order.status === "pending_full" && !sessionStorage.getItem(`pelunasan_redirect_${orderId}`)) {
            sessionStorage.setItem(`pelunasan_redirect_${orderId}`, "true");
            alert("Pesanan Anda telah selesai diproses! Silakan lakukan pelunasan pembayaran.");
            router.push(`/customer/pembayaran-pelunasan?orderId=${orderId}`);
            return;
          }

          if ((order.status === "shipped" || order.status === "in_transit" || order.status === "ready_to_ship") && !sessionStorage.getItem(`delivery_redirect_${orderId}`)) {
            sessionStorage.setItem(`delivery_redirect_${orderId}`, "true");
            router.push(`/customer/pesanan/${orderId}/delivery`);
            return;
          }
        }
      }
    });

    return () => unsubscribe();
  }, [orderId, user, router]);

  const getStatusTitle = (status) => {
    const statusMap = {
      "pending_dp": "Menunggu Pembayaran DP",
      "awaiting_dp_verification": "Menunggu Verifikasi DP",
      "dp_verified": "DP Terverifikasi",
      "in_progress": "Sedang Diproses",
      "pending_full": "Menunggu Pelunasan",
      "awaiting_full_verification": "Menunggu Verifikasi Pelunasan",
      "completed": "Pesanan Selesai",
      "shipped": "Sedang Dikirim",
      "delivered": "Pesanan Diterima",
    };
    return statusMap[status] || "Status Tidak Diketahui";
  };

  const getStatusMessage = (status) => {
    const messageMap = {
      "in_progress": "Tim dapur kami sedang menyiapkan hidangan Anda dengan penuh perhatian untuk menjamin kualitas terbaik.",
      "dp_verified": "Pembayaran DP Anda telah diverifikasi. Pesanan Anda akan segera diproses oleh tim dapur kami.",
      "pending_full": "Pesanan Anda telah selesai diproses. Silakan lakukan pelunasan pembayaran.",
      "awaiting_full_verification": "Bukti pelunasan Anda sedang diverifikasi oleh tim kami.",
      "shipped": "Pesanan Anda sedang dalam perjalanan menuju lokasi acara.",
      "completed": "Pesanan Anda telah selesai. Terima kasih telah mempercayai Jasun Katering!",
    };
    return messageMap[status] || "Pesanan Anda sedang diproses.";
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat detail pesanan...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAFAF5]">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12 px-4">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
            <svg
              className="w-16 h-16 text-red-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <h2 className="text-xl font-bold text-gray-900 mb-2">{error}</h2>
            <p className="text-gray-600 mb-6">
              Silakan kembali ke halaman pesanan Anda.
            </p>
            <button
              onClick={() => router.push("/customer/pesanan")}
              className="bg-[#006D33] text-white px-6 py-3 rounded-lg hover:bg-[#005228] transition-colors"
            >
              Kembali ke Pesanan
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!orderData) return null;

  const transformProgressUpdates = () => {
    if (!orderData.progressUpdates) return [];
    
    const allDocs = [];
    Object.entries(orderData.progressUpdates).forEach(([updateId, update]) => {
      if (update.uploads && Array.isArray(update.uploads)) {
        update.uploads.forEach((upload, index) => {
          allDocs.push({
            id: `${updateId}-${index}`,
            image: upload.url,
            title: upload.caption || "Update dari Dapur Kami",
            timestamp: update.timestamp,
            status: update.sentToCustomer ? "Status Pesanan: Progress" : null,
            type: upload.type
          });
        });
      }
    });
    
    allDocs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    return allDocs;
  };

  const documentation = transformProgressUpdates();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF5]">
      <Header />

      <ProgressStepper
        currentStatus={
          orderData.delivery?.status === "in_transit" || orderData.delivery?.status === "ready_to_ship"
            ? "shipped"
            : orderData.status
        }
        orderDate={orderData.createdAt}
      />

      <main className="flex-1 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-[#006D33] mb-3">
              Pesanan #{orderData.orderNumber}{" "}
              {orderData.delivery?.status === "in_transit" || orderData.delivery?.status === "ready_to_ship"
                ? "05 Pengiriman"
                : getStatusTitle(orderData.status)}
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mb-4">
              {orderData.delivery?.status === "in_transit" || orderData.delivery?.status === "ready_to_ship"
                ? "Pesanan Anda sedang dalam proses pengiriman. Tim kami akan segera mengirimkan pesanan ke lokasi acara Anda."
                : getStatusMessage(orderData.status)}
            </p>
            <a
              href="/customer/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Kembali ke Dashboard
            </a>
          </div>

          {orderData.status === "completed" && orderData.reviewSubmitted ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <CompletedOrderReview orderData={orderData} orderId={orderId} />
                <DeliveryInfoCard orderData={orderData} />
              </div>

              <div className="lg:col-span-1 space-y-6">
                <PaymentSummaryCard orderData={orderData} />
              </div>
            </div>
          ) : (
            <>
              <DeliveryTrackingSection orderData={orderData} orderId={orderId} />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <DocumentationSection documentation={documentation} />
                </div>

                <div className="lg:col-span-1">
                  <OrderSummary orderData={orderData} />
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
