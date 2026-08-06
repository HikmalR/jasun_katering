"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth-context";
import { database } from "@/lib/firebase";
import { ref, get, onValue, query, orderByChild, equalTo } from "firebase/database";

const statusGroups = [
  "Semua",
  "Menunggu Pembayaran DP",
  "Menunggu Verifikasi Pembayaran DP",
  "Menunggu Pelunasan",
  "Menunggu Verifikasi Pelunasan",
  "Diproses",
  "Pengiriman",
  "Perlu Review",
  "Selesai",
];

function getStatusGroup(status, reviewSubmitted = false) {
  if (!status) return "Semua";
  const normalized = String(status).toLowerCase();

  if (
    normalized === "pending_dp" ||
    normalized.includes("menunggu pembayaran dp") ||
    normalized.includes("menunggu pembayaran")
  ) {
    return "Menunggu Pembayaran DP";
  }

  if (
    normalized === "awaiting_dp_verification" ||
    normalized.includes("verifikasi pembayaran dp") ||
    normalized.includes("verifikasi dp")
  ) {
    return "Menunggu Verifikasi Pembayaran DP";
  }

  if (
    normalized === "pending_full" ||
    normalized.includes("menunggu pelunasan") ||
    normalized.includes("pelunasan")
  ) {
    return "Menunggu Pelunasan";
  }

  if (
    normalized === "awaiting_full_verification" ||
    normalized.includes("verifikasi pelunasan")
  ) {
    return "Menunggu Verifikasi Pelunasan";
  }

  if (
    normalized === "dp_verified" ||
    normalized === "in_progress" ||
    normalized.includes("process") ||
    normalized.includes("diproses") ||
    normalized.includes("masak")
  ) {
    return "Diproses";
  }
  if (normalized.includes("ship") || normalized.includes("kirim") || normalized.includes("delivery")) {
    return "Pengiriman";
  }
  if (normalized === "delivered" && !reviewSubmitted) {
    return "Perlu Review";
  }
  if (normalized.includes("selesai") || normalized.includes("complete")) {
    return "Selesai";
  }
  return "Semua";
}

function getOrderDetailRoute(orderId, status, reviewSubmitted = false) {
  const normalized = String(status).toLowerCase();

  if (normalized === "pending_dp") {
    return `/customer/pembayaran-dp?orderId=${orderId}`;
  }

  if (normalized === "awaiting_dp_verification") {
    return `/customer/konfirmasi-pembayaran?orderId=${orderId}`;
  }

  if (normalized === "pending_full") {
    return `/customer/pembayaran-pelunasan?orderId=${orderId}`;
  }

  if (normalized === "awaiting_full_verification" || normalized === "awaiting_full_payment_verification") {
    return `/customer/verifikasi-pelunasan?orderId=${orderId}`;
  }

  if (normalized.includes("complete") || normalized.includes("selesai")) {
    return `/customer/pesanan/${orderId}`;
  }

  if (normalized === "delivered" && !reviewSubmitted) {
    return `/customer/pesanan/${orderId}/review`;
  }

  return `/customer/pesanan/${orderId}`;
}

function formatCurrency(value) {
  if (typeof value !== "number") return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(timestamp) {
  if (!timestamp) return "-";
  const date = new Date(timestamp);
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function OrdersPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [menuMap, setMenuMap] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("Semua");

  useEffect(() => {
    const menusRef = ref(database, "menus");
    const unsubscribe = onValue(menusRef, (snapshot) => {
      const data = snapshot.val() || {};
      const map = Object.entries(data).reduce((acc, [id, menu]) => {
        acc[id] = menu;
        return acc;
      }, {});
      setMenuMap(map);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/customer");
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!user) return;

    setIsLoading(true);
    const ordersRef = ref(database, 'orders');
    const userOrdersQuery = query(ordersRef, orderByChild('userId'), equalTo(user.uid));

    const unsubscribe = onValue(
      userOrdersQuery,
      (snapshot) => {
        const results = [];

        snapshot.forEach((child) => {
          results.push({ id: child.key, ...child.val() });
        });

        results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setOrders(results);
        setIsLoading(false);
      },
      (error) => {
        console.error("Error fetching orders:", error);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const filteredOrders = orders.filter((order) => {
    if (activeFilter === "Semua") return true;
    return getStatusGroup(order.status, order.reviewSubmitted) === activeFilter;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat pesanan Anda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF5]">
      <Header />

      <main className="flex-1 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-[#006D33] mb-3">Pesanan Saya</h1>
            <p className="text-gray-600 max-w-2xl">
              Lihat riwayat pesanan dan status terkini secara langsung.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap gap-3">
            {statusGroups.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setActiveFilter(group)}
                className={`px-5 py-3 rounded-full border text-sm font-semibold transition-colors ${
                  activeFilter === group
                    ? "bg-[#006D33] text-white border-[#006D33]"
                    : "bg-white border-gray-300 text-gray-700 hover:border-[#006D33] hover:text-[#006D33]"
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="space-y-6">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="animate-pulse bg-white rounded-3xl shadow-sm border border-gray-200 p-6">
                  <div className="h-5 w-40 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 w-32 bg-gray-200 rounded mb-6"></div>
                  <div className="h-48 bg-gray-200 rounded-3xl"></div>
                </div>
              ))}
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-10 text-center">
              <p className="text-gray-700 text-lg font-semibold mb-2">Belum ada pesanan.</p>
              <p className="text-gray-500">Lakukan pemesanan sekarang untuk melihat riwayat pesanan Anda di sini.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredOrders.map((order) => {
                const itemCount = order.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0;
                const mainItem = order.items?.[0]?.name || "Pesanan Anda";
                const extraItemCount = Math.max((order.items?.length || 1) - 1, 0);
                const deliveryLabel = order.delivery?.event || order.delivery?.occasion || order.delivery?.address || "Detail acara";
                const statusLabel = getStatusGroup(order.status, order.reviewSubmitted);

                return (
                  <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-2">
                          <span className="font-semibold text-gray-900">#{order.orderNumber || order.id}</span>
                          <span>•</span>
                          <span>Dipesan {formatDate(order.createdAt)}</span>
                        </div>
                        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#F0F7EE] text-[#2D5D31] font-semibold text-sm">
                          {statusLabel}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-6 items-center">
                      <div className="flex items-center gap-4">
                        <div className="relative w-24 h-24 rounded-3xl overflow-hidden bg-[#F5F8F0] flex items-center justify-center">
                          {(() => {
                            const orderItem = order.items?.[0];
                            const itemImage = orderItem?.image || menuMap[orderItem?.menuId]?.image;
                            return itemImage ? (
                              <img
                                src={itemImage}
                                alt={mainItem}
                                className="w-full h-full object-cover"
                              />
                            ) : null;
                          })()}
                        </div>
                        <div>
                          <p className="font-semibold text-lg text-gray-900">{mainItem}{extraItemCount > 0 ? ` +${extraItemCount} lainnya` : ""}</p>
                          <p className="text-gray-500 mt-1">{itemCount} Porsi • {deliveryLabel}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => router.push(getOrderDetailRoute(order.id, order.status, order.reviewSubmitted))}
                          className="px-5 py-3 rounded-full bg-[#006D33] text-white hover:bg-[#005228] transition-colors"
                        >
                          Lihat Detail
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
