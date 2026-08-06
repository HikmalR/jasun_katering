"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ref, get, push, update } from "firebase/database";
import { database } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ReviewPage() {
  const router = useRouter();
  const params = useParams();
  const { user, loading: authLoading } = useAuth();
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [itemReviews, setItemReviews] = useState([]);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/customer/masuk");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (params.orderId && user) {
      fetchOrderData();
    }
  }, [params.orderId, user]);

  const fetchOrderData = async () => {
    try {
      setLoading(true);
      const orderRef = ref(database, `orders/${params.orderId}`);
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

      if (order.status !== "delivered" && order.status !== "completed") {
        alert("Review hanya bisa diberikan setelah pesanan diterima");
        router.push(`/customer/pesanan/${params.orderId}`);
        return;
      }

      if (order.reviewSubmitted) {
        router.push(`/customer/pesanan/${params.orderId}`);
        return;
      }

      setOrderData(order);

      const initialReviews = order.items.map(item => ({
        itemId: item.id || item.name,
        itemName: item.name,
        itemImage: item.image,
        rating: 0,
        comment: "",
      }));
      setItemReviews(initialReviews);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching order:", error);
      alert("Gagal memuat data pesanan");
      router.push("/customer/pesanan");
    }
  };

  const handleRatingChange = (index, rating) => {
    const updated = [...itemReviews];
    updated[index].rating = rating;
    setItemReviews(updated);
  };

  const handleCommentChange = (index, comment) => {
    const updated = [...itemReviews];
    updated[index].comment = comment;
    setItemReviews(updated);
  };

  const handleSubmit = async () => {
    const hasAtLeastOneRating = itemReviews.some(review => review.rating > 0);
    
    if (!hasAtLeastOneRating) {
      alert("Silakan berikan rating minimal untuk satu item");
      return;
    }

    try {
      setSubmitting(true);

      const reviewsRef = ref(database, "reviews");
      const newReviewRef = push(reviewsRef);

      const totalRating = itemReviews.reduce((sum, r) => sum + r.rating, 0);
      const avgRating = totalRating / itemReviews.filter(r => r.rating > 0).length;

      const reviewData = {
        reviewId: newReviewRef.key,
        orderId: params.orderId,
        orderNumber: orderData.orderNumber,
        userId: user.uid,
        userName: user.displayName || user.email,
        itemReviews: itemReviews.filter(r => r.rating > 0),
        overallRating: avgRating,
        createdAt: new Date().toISOString(),
        status: "pending",
        visible: true,
      };

      await update(newReviewRef, reviewData);

      const orderRef = ref(database, `orders/${params.orderId}`);
      await update(orderRef, {
        reviewSubmitted: true,
        reviewId: newReviewRef.key,
        status: "completed",
        updatedAt: new Date().toISOString(),
      });

      alert("Terima kasih atas review Anda!");
      router.push(`/customer/pesanan/${params.orderId}`);
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Gagal mengirim review. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSkip = () => {
    router.push("/customer/dashboard");
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }) + " WIB";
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

  if (!orderData) return null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF5]">
      <Header />

      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-[#006D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Terima Kasih! Bagaimana rasa hidangan kami?
            </h1>
            <p className="text-gray-600 text-lg">
              Ulasan Anda membantu kami menjaga cita rasa tradisional tetap istimewa.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
            <p className="text-sm text-gray-600 uppercase mb-2">Detail Pesanan</p>
            <p className="text-2xl font-bold text-gray-900 mb-1">#{orderData.orderNumber}</p>
            <div className="flex items-center gap-2 text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">{formatDate(orderData.deliveredAt || orderData.createdAt)}</span>
            </div>
          </div>

          <div className="space-y-6 mb-8">
            {itemReviews.map((review, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <div className="flex gap-4 mb-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={review.itemImage || "/png/placeholder.png"}
                      alt={review.itemName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{review.itemName}</h3>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => handleRatingChange(index, star)}
                          className="focus:outline-none"
                        >
                          <svg
                            className={`w-8 h-8 ${
                              star <= review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                            />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <textarea
                  value={review.comment}
                  onChange={(e) => handleCommentChange(index, e.target.value)}
                  placeholder="Tulis ulasan Anda (Opsional)"
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006D33] focus:border-transparent resize-none"
                />
              </div>
            ))}
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex-1 py-4 bg-[#006D33] text-white rounded-lg hover:bg-[#005228] transition-colors font-bold text-lg disabled:opacity-50"
            >
              {submitting ? "Mengirim..." : "Kirim Ulasan"}
            </button>
            <button
              onClick={handleSkip}
              disabled={submitting}
              className="flex-1 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold disabled:opacity-50"
            >
              Nanti Saja
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
