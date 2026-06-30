"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MenuHero from "./components/MenuHero";
import MenuFilter from "./components/MenuFilter";
import MenuCard from "./components/MenuCard";
import OrderModal from "./components/OrderModal";
import SuccessModal from "./components/SuccessModal";
import { menuItems, categories, sortOptions } from "./menuData";

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("Terpopuler");
  const [orderItem, setOrderItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successItem, setSuccessItem] = useState(null);
  const [successQty, setSuccessQty] = useState(0);

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "Harga Terendah": return a.price - b.price;
      case "Harga Tertinggi": return b.price - a.price;
      case "Terbaru": return b.id - a.id;
      default: return 0;
    }
  });

  function handleOrder(item) {
    setOrderItem(item);
    setQuantity(item.minOrder);
  }

  function handleAddToCart() {
    setSuccessItem(orderItem);
    setSuccessQty(quantity);
    setOrderItem(null);
    setShowSuccess(true);
  }

  function handleCloseSuccess() {
    setShowSuccess(false);
    setSuccessItem(null);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <MenuHero />
      <MenuFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        sortOptions={sortOptions}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      <main className="flex-1 bg-gray-50 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sortedItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">Tidak ada menu yang ditemukan.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedItems.map((item) => (
                  <MenuCard key={item.id} item={item} onOrder={handleOrder} />
                ))}
              </div>
              <div className="mt-12 text-center">
                <button className="px-8 py-3 border-2 border-[#006D33] text-[#006D33] font-semibold rounded-lg hover:bg-[#006D33] hover:text-white transition-colors inline-flex items-center gap-2">
                  Muat Lebih Banyak
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      </main>
      {orderItem && (
        <OrderModal
          item={orderItem}
          quantity={quantity}
          setQuantity={setQuantity}
          onAddToCart={handleAddToCart}
          onClose={() => setOrderItem(null)}
        />
      )}
      {showSuccess && successItem && (
        <SuccessModal
          item={successItem}
          quantity={successQty}
          onClose={handleCloseSuccess}
        />
      )}
      <Footer />
    </div>
  );
}
