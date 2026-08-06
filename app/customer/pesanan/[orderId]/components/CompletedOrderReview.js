"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ref, get } from "firebase/database";
import { database } from "@/lib/firebase";

export default function CompletedOrderReview({ orderData, orderId }) {
  const router = useRouter();
  const [reviewData, setReviewData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReview() {
      if (!orderData.reviewId) {
        setLoading(false);
        return;
      }

      try {
        const reviewRef = ref(database, `reviews/${orderData.reviewId}`);
        const snapshot = await get(reviewRef);
        
        if (snapshot.exists()) {
          setReviewData(snapshot.val());
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching review:", error);
        setLoading(false);
      }
    }

    if (orderData.reviewSubmitted) {
      fetchReview();
    } else {
      setLoading(false);
    }
  }, [orderData.reviewId, orderData.reviewSubmitted]);

  const formatCurrency = (value) => {
    if (typeof value !== "number") return "Rp 0";
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-5 h-5 ${
              star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"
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
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <p className="text-gray-600 text-center">Memuat review...</p>
      </div>
    );
  }

  if (!orderData.reviewSubmitted || !reviewData) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold text-gray-900">Detail Pesanan dan Review</h2>
          <span className="px-3 py-1 bg-[#006D33] text-white text-sm font-bold rounded-full">
            {reviewData.itemReviews?.length || 0} ITEMS
          </span>
        </div>
      </div>

      <div className="space-y-6">
        {orderData.items?.map((item, index) => {
          const itemReview = reviewData.itemReviews?.find(
            (r) => r.itemId === item.id || r.itemName === item.name
          );

          return (
            <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>
                      <p className="text-gray-600 mb-3">
                        {item.quantity} {item.unit || "Porsi"} × {formatCurrency(item.price)} ={" "}
                        <span className="font-bold text-gray-900">
                          {formatCurrency(item.quantity * item.price)}
                        </span>
                      </p>

                      {itemReview ? (
                        <div className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center gap-3 mb-2">
                            {renderStars(itemReview.rating)}
                            <span className="text-lg font-bold text-gray-900">
                              {itemReview.rating}/5
                            </span>
                          </div>
                          {itemReview.comment && (
                            <p className="text-gray-700 text-sm leading-relaxed">
                              "{itemReview.comment}"
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="bg-gray-50 rounded-lg p-4">
                          <p className="text-gray-500 text-sm">Belum ada review untuk item ini</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
