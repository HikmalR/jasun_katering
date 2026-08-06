"use client";

import { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "@/lib/firebase";

export default function ReviewsSection({ menuId, menuName }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  useEffect(() => {
    if (!menuId) return;

    const reviewsRef = ref(database, "reviews");
    
    const unsubscribe = onValue(reviewsRef, (snapshot) => {
      if (snapshot.exists()) {
        const allReviews = [];
        
        snapshot.forEach((child) => {
          const review = child.val();
          
          if (review.visible !== false) {
            const hasThisMenu = review.itemReviews?.some(item => 
              item.itemId === menuId || 
              item.itemName?.toLowerCase() === menuName?.toLowerCase()
            );
            
            if (hasThisMenu) {
              allReviews.push(review);
            }
          }
        });
        
        allReviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setReviews(allReviews);
        setTotalReviews(allReviews.length);
        
        if (allReviews.length > 0) {
          const totalRating = allReviews.reduce((sum, review) => sum + (review.overallRating || 0), 0);
          setAverageRating(totalRating / allReviews.length);
        } else {
          setAverageRating(0);
        }
      } else {
        setReviews([]);
        setTotalReviews(0);
        setAverageRating(0);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching reviews:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [menuId, menuName]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Hari ini";
    if (diffDays === 1) return "Kemarin";
    if (diffDays < 7) return `${diffDays} hari yang lalu`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu yang lalu`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} bulan yang lalu`;
    return `${Math.floor(diffDays / 365)} tahun yang lalu`;
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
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
    ));
  };

  if (loading) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-sm">
        <div className="animate-pulse">
          <div className="h-8 w-48 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-4">
            <div className="h-24 bg-gray-200 rounded"></div>
            <div className="h-24 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (totalReviews === 0) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Review & Rating</h2>
        <div className="text-center py-8">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <p className="text-gray-600">Belum ada review untuk menu ini</p>
          <p className="text-sm text-gray-500 mt-2">Jadilah yang pertama memberikan review!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Review & Rating</h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            <svg className="w-6 h-6 text-yellow-400 fill-current" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span className="text-2xl font-bold text-gray-900 ml-2">{averageRating.toFixed(1)}</span>
          </div>
          <span className="text-gray-600">({totalReviews} review)</span>
        </div>
      </div>

      <div className="space-y-6">
        {reviews.map((review) => {
          const menuReview = review.itemReviews?.find(item => 
            item.itemId === menuId || 
            item.itemName?.toLowerCase() === menuName?.toLowerCase()
          );

          if (!menuReview) return null;

          return (
            <div key={review.reviewId} className="border-b border-gray-200 pb-6 last:border-b-0">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-[#006D33] rounded-full flex items-center justify-center text-white font-bold">
                      {review.userName?.charAt(0).toUpperCase() || "?"}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{review.userName || "Anonymous"}</p>
                      <p className="text-sm text-gray-500">{formatDate(review.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 ml-13">
                    {renderStars(menuReview.rating)}
                  </div>
                </div>
              </div>

              {menuReview.comment && (
                <p className="text-gray-700 leading-relaxed mb-4 ml-13">
                  {menuReview.comment}
                </p>
              )}

              {review.adminReply && (
                <div className="ml-13 mt-4 bg-green-50 border-l-4 border-[#006D33] rounded-r-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-[#006D33] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-semibold text-[#006D33]">Balasan dari {review.adminReply.repliedBy || "Admin"}</p>
                        <span className="text-xs text-gray-500">•</span>
                        <p className="text-xs text-gray-500">{formatDate(review.adminReply.repliedAt)}</p>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {review.adminReply.text}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
