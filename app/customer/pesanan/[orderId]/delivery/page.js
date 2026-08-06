"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ref, get, onValue } from "firebase/database";
import { database } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProgressStepper from "../components/ProgressStepper";
import DeliveryTrackingSection from "../components/DeliveryTrackingSection";
import OrderSummary from "../components/OrderSummary";
import DocumentationSection from "../components/DocumentationSection";

export default function DeliveryPage() {
  const router = useRouter();
  const params = useParams();
  const { user, loading: authLoading } = useAuth();
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);

  const orderId = params.orderId;

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/customer/masuk");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!orderId || !user) return;

    const loadOrder = async () => {
      try {
        setLoading(true);
        const orderRef = ref(database, `orders/${orderId}`);
        const snapshot = await get(orderRef);
        if (!snapshot.exists()) {
          setLoading(false);
          router.push('/customer/pesanan');
          return;
        }

        const order = snapshot.val();
        if (order.userId !== user.uid) {
          router.push('/customer');
          return;
        }

        setOrderData(order);
        setLoading(false);
      } catch (err) {
        console.error('Error loading order for delivery page:', err);
        setLoading(false);
      }
    };

    loadOrder();

    const orderRef = ref(database, `orders/${orderId}`);
    const unsubscribe = onValue(orderRef, (snapshot) => {
      if (snapshot.exists()) {
        const order = snapshot.val();
        if (order.userId === user.uid) {
          setOrderData(order);
        }
      }
    });

    return () => unsubscribe();
  }, [orderId, user, router]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat informasi pengiriman...</p>
        </div>
      </div>
    );
  }

  if (!orderData) return null;

  const transformProgressUpdates = (progressUpdates) => {
    if (!progressUpdates) return [];

    const allDocs = [];
    Object.entries(progressUpdates).forEach(([updateId, update]) => {
      if (update.uploads && Array.isArray(update.uploads)) {
        update.uploads.forEach((upload, index) => {
          allDocs.push({
            id: `${updateId}-${index}`,
            image: upload.url,
            title: upload.caption || "Update dari Dapur Kami",
            timestamp: update.timestamp,
            status: update.sentToCustomer ? "Status Pesanan: Progress" : null,
            type: upload.type,
          });
        });
      }
    });

    allDocs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    return allDocs;
  };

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
              Status Pengiriman
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mb-4">
              Pesanan Anda sedang dalam proses pengiriman. Berikut informasi terbaru mengenai pengiriman.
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <DeliveryTrackingSection orderData={orderData} orderId={orderId} />
              <DocumentationSection documentation={transformProgressUpdates(orderData.progressUpdates)} />
            </div>

            <div className="lg:col-span-1">
              <OrderSummary orderData={orderData} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
