"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ref, onValue, get, query, orderByChild, equalTo } from "firebase/database";
import { database } from "@/lib/firebase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth-context";
import { whyChooseUs } from "./dashboardData";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [featuredMenus, setFeaturedMenus] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const userName = user?.displayName || user?.email?.split('@')[0] || "Pengguna";

  useEffect(() => {
    if (!loading && !user) {
      router.push("/customer");
    }
  }, [user, loading, router]);

  useEffect(() => {
    const menusRef = ref(database, 'menus');
    const unsubscribe = onValue(menusRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const menusArray = Object.entries(data).map(([id, menu]) => ({
          id,
          ...menu
        }));
        setFeaturedMenus(menusArray.slice(0, 4));
      } else {
        setFeaturedMenus([]);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const ordersRef = ref(database, 'orders');
    const userOrdersQuery = query(ordersRef, orderByChild('userId'), equalTo(user.uid));
    
    const unsubscribe = onValue(userOrdersQuery, (snapshot) => {
      const orders = [];
      
      snapshot.forEach((child) => {
        orders.push({ id: child.key, ...child.val() });
      });

      orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setRecentOrders(orders.slice(0, 2));
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  function getStatusGroup(status) {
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

    if (normalized.includes("process") || normalized.includes("diproses") || normalized.includes("masak")) {
      return "Diproses";
    }
    if (normalized.includes("ship") || normalized.includes("kirim") || normalized.includes("delivery")) {
      return "Pengiriman";
    }
    if (normalized.includes("selesai") || normalized.includes("complete")) {
      return "Selesai";
    }
    return "Semua";
  }

  function getStatusBadge(status) {
    const group = getStatusGroup(status);
    switch (group) {
      case "Selesai":
        return "bg-green-100 text-green-700";
      case "Diproses":
      case "Menunggu Pembayaran DP":
      case "Menunggu Verifikasi Pembayaran DP":
      case "Menunggu Pelunasan":
      case "Menunggu Verifikasi Pelunasan":
        return "bg-yellow-100 text-yellow-700";
      case "Pengiriman":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  function formatCurrency(value) {
    if (value == null || value === "") return "Rp 0";
    const numeric = typeof value === "number" ? value : Number(value.toString().replace(/[^0-9]/g, ""));
    if (Number.isNaN(numeric)) return String(value);
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(numeric);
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

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF5]">
      <Header />
      
      <main className="flex-1">
        <section className="bg-gradient-to-br from-[#F5F5DC] to-[#FFF8DC] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                  Halo, {userName}!
                </h1>
                <h2 className="text-3xl md:text-4xl font-bold text-[#006D33] mb-6">
                  Mau Pesan Apa Hari Ini?
                </h2>
                <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                  Nikmati kemudahan pesan katering favorit Anda dengan status pesanan real-time. Rasakan perpaduan tradisi dan layanan modern kami.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/customer/menu"
                    className="inline-flex items-center justify-center gap-2 bg-[#006D33] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#005228] transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Pesan Sekarang
                  </Link>
                  <Link
                    href="/customer/menu"
                    className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-lg font-semibold border-2 border-gray-300 hover:border-[#006D33] hover:text-[#006D33] transition-colors"
                  >
                    Lihat Menu Paket
                  </Link>
                </div>
              </div>
              
              <div className="relative">
                <div className="relative bg-white rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-transform">
                  <div className="relative h-80 rounded-xl overflow-hidden">
                    <Image
                      src="/png/nasikotakjasun2.jpeg"
                      alt="Nasi Kotak Premium"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Menu Pilihan Kami</h2>
                <p className="text-gray-600">Rekomendasi hidangan terbaik untuk hari ini.</p>
              </div>
              <Link
                href="/customer/menu"
                className="hidden md:flex items-center gap-2 text-[#006D33] font-semibold hover:text-[#005228]"
              >
                Lihat Semua Menu
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredMenus.map((menu) => (
                <div key={menu.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                  <div className="relative h-48">
                    <Image
                      src={menu.image}
                      alt={menu.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    {menu.badge && (
                      <span className="absolute top-3 left-3 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                        {menu.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{menu.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{menu.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-[#006D33]">
                        Rp {menu.price.toLocaleString('id-ID')}
                      </span>
                      <button className="w-8 h-8 bg-[#006D33] text-white rounded-full flex items-center justify-center hover:bg-[#005228] transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Pesanan Terakhir</h2>
                <p className="text-gray-600">Riwayat pesanan terbaru Anda.</p>
              </div>
              <Link
                href="/customer/pesanan"
                className="hidden md:flex items-center gap-2 text-[#006D33] font-semibold hover:text-[#005228]"
              >
                Riwayat Lengkap
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        ID Pesanan
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Tanggal Pemesanan
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentOrders.map((order) => {
                      const statusLabel = getStatusGroup(order.status);
                      const detailHref =
                        statusLabel === "Menunggu Verifikasi Pembayaran DP"
                          ? "/customer/konfirmasi-pembayaran"
                          : `/customer/pembayaran-dp?orderId=${order.id}`;

                      return (
                        <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="font-semibold text-gray-900">#{order.orderNumber || order.id}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                            {formatDate(order.createdAt)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(order.status)}`}>
                              {statusLabel}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right">
                            <Link
                              href={detailHref}
                              onClick={() => {
                                if (statusLabel === "Menunggu Verifikasi Pembayaran DP") {
                                  localStorage.setItem("currentOrderId", order.id);
                                }
                              }}
                              className="text-[#006D33] hover:text-[#005228] font-semibold"
                            >
                              Detail
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Mengapa Memilih Kami?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Komitmen kami untuk memberikan layanan terbaik dengan kualitas makanan yang terjaga.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="text-center p-8 rounded-xl bg-gray-50 hover:bg-[#e6f2ed] transition-colors border border-gray-100">
                  <div className="w-16 h-16 mx-auto mb-4 bg-[#006D33] rounded-full flex items-center justify-center text-3xl">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
