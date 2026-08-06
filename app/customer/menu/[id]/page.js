"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { ref, get } from "firebase/database";
import { database } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import ReviewsSection from "./components/ReviewsSection";

export default function MenuDetailPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviewStats, setReviewStats] = useState({ avgRating: 0, count: 0 });

  useEffect(() => {
    async function fetchMenu() {
      try {
        const menuRef = ref(database, `menus/${id}`);
        const snapshot = await get(menuRef);
        
        if (snapshot.exists()) {
          const menuData = { id: id, ...snapshot.val() };
          setMenu(menuData);
        } else {
          setMenu(null);
        }
      } catch (error) {
        console.error("Error fetching menu:", error);
        setMenu(null);
      } finally {
        setLoading(false);
      }
    }

    fetchMenu();
  }, [id]);

  useEffect(() => {
    async function fetchReviewStats() {
      try {
        const reviewsRef = ref(database, 'reviews');
        const snapshot = await get(reviewsRef);
        
        if (snapshot.exists()) {
          const allReviews = snapshot.val();
          let totalRating = 0;
          let reviewCount = 0;
          
          Object.values(allReviews).forEach(review => {
            if (review.itemReviews && Array.isArray(review.itemReviews)) {
              review.itemReviews.forEach(itemReview => {
                if (itemReview.itemId === id || itemReview.itemName === menu?.name) {
                  totalRating += itemReview.rating || 0;
                  reviewCount++;
                }
              });
            }
          });
          
          const avgRating = reviewCount > 0 ? (totalRating / reviewCount).toFixed(1) : 0;
          setReviewStats({ avgRating: parseFloat(avgRating), count: reviewCount });
        }
      } catch (error) {
        console.error("Error fetching review stats:", error);
      }
    }

    if (menu) {
      fetchReviewStats();
    }
  }, [id, menu]);

  if (loading || authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat detail menu...</p>
        </div>
      </div>
    );
  }

  if (!menu) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center py-20">
          <div className="text-center">
            <svg className="w-24 h-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Menu Tidak Ditemukan</h2>
            <p className="text-gray-600 mb-6">Menu yang Anda cari tidak tersedia</p>
            <Link href="/customer/menu" className="inline-block bg-white border-2 border-[#006D33] text-[#006D33] font-semibold px-6 py-3 rounded-lg hover:bg-[#006D33] hover:text-white transition-colors">
              Kembali ke Katalog Menu
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      
      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/customer/menu" className="inline-flex items-center gap-2 bg-white border-2 border-[#006D33] text-[#006D33] font-semibold px-6 py-3 rounded-lg mb-8 hover:bg-[#006D33] hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Kembali ke Katalog Menu
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="aspect-square bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                {menu.image ? (
                  <img src={menu.image} alt={menu.name} className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-32 h-32 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                )}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                {menu.category}
              </span>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {menu.name}
              </h1>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg 
                      key={star} 
                      className={`w-5 h-5 ${star <= Math.round(reviewStats.avgRating) ? 'text-yellow-400' : 'text-gray-300'} fill-current`} 
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-900 font-semibold">{reviewStats.avgRating || 0}</span>
                <span className="text-gray-500 text-sm">({reviewStats.count} ulasan)</span>
              </div>
              
              <div className="mb-4">
                <p className="text-3xl font-bold text-gray-900">
                  Rp {menu.price?.toLocaleString('id-ID')}
                  <span className="text-base font-normal text-gray-500"> / {menu.unit || 'porsi'}</span>
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Minimum pemesanan {menu.minOrder || 1} {menu.unit || 'porsi'}
                </p>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                {menu.description || `Nikmati cita rasa otentik Nusantara dalam satu kemasan praktis. Paket ${menu.name} kami menggunakan beras organik pilihan, dipadukan dengan oseng tempeh kacang, telur balado, dan sambal terasi khas Jasun Katering. Sangat cocok untuk acara kantor, syukuran, atau pertemuan keluarga. Dibuat fresh setiap hari tanpa bahan pengawet.`}
              </p>
            </div>
          </div>

          <ReviewsSection menuId={id} menuName={menu.name} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
