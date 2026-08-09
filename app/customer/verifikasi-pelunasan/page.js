"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ref, get, onValue } from "firebase/database";
import { database } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const dynamic = 'force-dynamic';

function VerifikasiPelunasanContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);

  const orderId = searchParams.get("orderId");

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
          router.push("/customer/pesanan");
          return;
        }

        const order = snapshot.val();

        if (order.userId !== user.uid) {
          router.push("/customer/pesanan");
          return;
        }

        setOrderData(order);
        setLoading(false);
      } catch (err) {
        console.error("Error loading order:", err);
        router.push("/customer/pesanan");
      }
    };

    loadOrderData();

    const orderRef = ref(database, `orders/${orderId}`);
    const unsubscribe = onValue(orderRef, (snapshot) => {
      if (snapshot.exists()) {
        const order = snapshot.val();
        if (order.userId === user.uid) {
          setOrderData(order);
          
          if (order.payment?.fullPayment?.status === "verified") {
            router.push(`/customer/pesanan/${orderId}`);
          } else if (order.status === "completed") {
            router.push(`/customer/pesanan/${orderId}`);
          } else if (order.payment?.fullPayment?.status === "rejected") {
            router.push(`/customer/pembayaran-ditolak?orderId=${orderId}&type=pelunasan`);
          }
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
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  if (!orderData) return null;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#006D33] text-white flex items-center justify-center text-sm font-semibold">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-[#006D33] whitespace-nowrap">Keranjang</span>
                </div>
                <div className="w-8 h-0.5 bg-[#006D33]"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#006D33] text-white flex items-center justify-center text-sm font-semibold">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-[#006D33] whitespace-nowrap">DP</span>
                </div>
                <div className="w-8 h-0.5 bg-[#006D33]"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#006D33] text-white flex items-center justify-center text-sm font-semibold">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-[#006D33] whitespace-nowrap">Progress</span>
                </div>
                <div className="w-8 h-0.5 bg-[#006D33]"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#006D33] text-white flex items-center justify-center text-sm font-semibold">04</div>
                  <span className="text-sm font-semibold text-[#006D33] whitespace-nowrap">Pelunasan</span>
                </div>
                <div className="w-8 h-0.5 bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-semibold">05</div>
                  <span className="text-sm text-gray-600 whitespace-nowrap">Dikirim</span>
                </div>
                <div className="w-8 h-0.5 bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-semibold">06</div>
                  <span className="text-sm text-gray-600 whitespace-nowrap">Selesai</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="max-w-2xl w-full">
              <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
            <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <div className="mb-4">
              <span className="inline-block bg-green-400 text-gray-900 text-sm font-bold px-4 py-1 rounded-full">
                Order ID: #{orderData.orderNumber || orderId.slice(0, 8)}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-[#006D33] mb-4">
              Pelunasan Sedang Diverifikasi
            </h1>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-lg mx-auto">
              Bukti pelunasan Anda sedang diperiksa oleh tim kami. 
              Klik tombol "Pesanan Saya" di atas untuk melihat kemajuan pesanan anda.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm font-semibold uppercase">Status Verifikasi</span>
                </div>
                <p className="text-gray-900 font-bold text-lg">Dalam Antrian</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm font-semibold uppercase">Estimasi Waktu</span>
                </div>
                <p className="text-gray-900 font-bold text-lg">15 - 30 Menit</p>
              </div>
            </div>

            <Link
              href="/customer/dashboard"
              className="inline-flex items-center gap-2 bg-white border-2 border-[#006D33] text-[#006D33] font-bold px-8 py-3 rounded-lg hover:bg-[#006D33] hover:text-white transition-colors mb-6"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Kembali ke Beranda
            </Link>

            <p className="text-gray-600 text-sm">
              Butuh bantuan cepat?{" "}
              <a 
                href="https://wa.me/6282299104029" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#006D33] font-semibold hover:underline"
              >
                Hubungi Admin
              </a>
            </p>
          </div>
        </div>
      </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function VerifikasiPelunasanPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    }>
      <VerifikasiPelunasanContent />
    </Suspense>
  );
}
