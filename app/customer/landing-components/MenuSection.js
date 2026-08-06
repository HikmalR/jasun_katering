"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ref, onValue } from "firebase/database";
import { database } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import LoginPromptModal from "../menu/components/LoginPromptModal";

export default function MenuSection() {
  const { user } = useAuth();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const menusRef = ref(database, 'menus');
    const unsubscribe = onValue(menusRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const menusArray = Object.entries(data).map(([id, menu]) => ({
          id,
          ...menu
        }));
        setMenus(menusArray.slice(0, 4));
      } else {
        setMenus([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  function handleAddToCart(item) {
    if (!user) {
      setShowLoginPrompt(true);
      return;
    }
  }

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
            <p className="text-gray-600">Memuat menu...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Menu Pilihan Kami</h2>
            <p className="text-gray-600">Ragam hidangan lezat untuk meriahkan momen spesial Anda.</p>
          </div>
          <Link 
            href="/customer/menu" 
            className="hidden md:flex items-center gap-2 text-[#006D33] font-semibold hover:text-[#005228]"
          >
            Lihat Semua Menu
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menus.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48 bg-gray-200">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-[#006D33] font-semibold">
                    Rp {item.price?.toLocaleString('id-ID') || '0'}
                  </span>
                  <button 
                    onClick={() => handleAddToCart(item)}
                    className="bg-[#FFE600] hover:bg-[#e6cf00] text-black p-2 rounded-full transition-colors"
                    aria-label={`Tambah ${item.name} ke keranjang`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link 
            href="/customer/menu" 
            className="inline-flex items-center gap-2 text-[#006D33] font-semibold hover:text-[#005228]"
          >
            Lihat Semua Menu
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {showLoginPrompt && (
        <LoginPromptModal onClose={() => setShowLoginPrompt(false)} />
      )}
    </section>
  );
}
