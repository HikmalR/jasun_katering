"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ref, onValue } from "firebase/database";
import { database } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import { useCart } from "@/lib/cart-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OrderModal from "./components/OrderModal";
import SuccessModal from "./components/SuccessModal";
import LoginPromptModal from "./components/LoginPromptModal";

export default function MenuPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { addToCart } = useCart();
  const [menus, setMenus] = useState([]);
  const [menusLoading, setMenusLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [orderItem, setOrderItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successItem, setSuccessItem] = useState(null);
  const [successQty, setSuccessQty] = useState(0);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const categories = ["Semua", "Makanan Berat", "Makanan Ringan", "Minuman", "Makanan Penutup"];

  useEffect(() => {
    const menusRef = ref(database, 'menus');
    const unsubscribe = onValue(menusRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const menusArray = Object.entries(data).map(([id, menu]) => ({
          id,
          ...menu
        }));
        setMenus(menusArray);
      } else {
        setMenus([]);
      }
      setMenusLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading || menusLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat menu...</p>
        </div>
      </div>
    );
  }

  const filteredItems = menus.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  function handleOrder(item) {
    if (!user) {
      setShowLoginPrompt(true);
      return;
    }
    setOrderItem(item);
    setQuantity(item.minOrder || 1);
  }

  function handleAddToCart() {
    addToCart(orderItem, quantity);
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
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <section className="bg-gradient-to-br from-[#F5F5DC] to-[#FFF8DC] py-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-[#006D33] mb-4">
            Katalog Menu
          </h1>
          <p className="text-gray-600 text-lg max-w-3xl">
            Temukan harmoni rasa otentik Jawa dan Sunda. Kami menyajikan hidangan pilihan dengan 
            bahan segar dan rempah-warisan Nusantara untuk setiap momen berharga Anda.
          </p>
          
          <div className="mt-8 flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="relative flex-1 max-w-md">
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Cari hidangan favoritmu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
              />
            </div>
            
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2.5 rounded-full font-medium transition-colors ${
                    activeCategory === category
                      ? 'bg-[#006D33] text-white'
                      : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-[#006D33]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <svg className="w-24 h-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-500 text-lg">Tidak ada menu yang ditemukan.</p>
              <p className="text-gray-400 text-sm mt-2">Coba kata kunci atau kategori lain</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                  <div className="relative h-48 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <svg className="w-16 h-16 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    )}
                    {item.badge && (
                      <span className="absolute top-3 right-3 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                        {item.category}
                      </span>
                      <div className="text-right">
                        <p className="text-lg font-bold text-gray-900">
                          Rp {item.price?.toLocaleString('id-ID')}
                        </p>
                        <p className="text-xs text-gray-500 uppercase">PER {item.unit || 'PORSI'}</p>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
                      {item.name}
                    </h3>
                    
                    <button
                      onClick={() => handleOrder(item)}
                      className="w-full bg-[#006D33] hover:bg-[#005228] text-white font-semibold py-3 rounded-lg transition-colors mb-2"
                    >
                      Pesan Sekarang
                    </button>
                    
                    <Link
                      href={`/customer/menu/${item.id}`}
                      className="block w-full text-center text-[#006D33] hover:text-[#005228] font-semibold text-sm transition-colors py-2"
                    >
                      Lihat Detail
                    </Link>
                  </div>
                </div>
              ))}
            </div>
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
      
      {showLoginPrompt && (
        <LoginPromptModal onClose={() => setShowLoginPrompt(false)} />
      )}
      
      <Footer />
    </div>
  );
}
