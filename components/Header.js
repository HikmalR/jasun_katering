"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartItemCount = cartItems.length;
  const pathname = usePathname();

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      router.push("/");
    }
  };

  const userName = user?.displayName || user?.email?.split('@')[0] || "User";
  const homeLink = user ? "/customer/dashboard" : "/customer";

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded flex items-center justify-center">
              <img src="/png/logo.png" alt="Logo" className="w-8 h-8" />
            </div>
            <span className="font-semibold text-lg text-[#006D33]">Jasun Katering</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href={homeLink} className={(pathname === "/customer" || pathname === "/customer/dashboard") ? "text-[#006D33] hover:text-[#005228] font-bold" : "text-gray-700 hover:text-gray-900 font-medium"}>
              Beranda
            </Link>
            <Link href="/customer/menu" className={pathname === "/customer/menu" ? "text-[#006D33] hover:text-[#005228] font-bold" : "text-gray-700 hover:text-gray-900 font-medium"}>
              Menu
            </Link>
              {user && (
                <Link href="/customer/pesanan" className={pathname === "/customer/pesanan" ? "text-[#006D33] hover:text-[#005228] font-bold" : "text-gray-700 hover:text-gray-900 font-medium"}>
                  Pesanan Saya
                </Link>
              )}
              <Link href="/customer/tentang-kami" className={pathname === "/customer/tentang-kami" ? "text-[#006D33] hover:text-[#005228] font-bold" : "text-gray-700 hover:text-gray-900 font-medium"}>
                Tentang Kami
              </Link>
            <Link href="/customer/kontak" className={pathname === "/customer/kontak" ? "text-[#006D33] hover:text-[#005228] font-bold" : "text-gray-700 hover:text-gray-900 font-medium"}>
              Kontak
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Link href="/customer/keranjang" className="relative p-2 text-gray-700 hover:text-[#006D33] transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FFE600] text-black text-xs font-bold rounded-full flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Link>

                {/* notification bell removed */}
                {/* gear icon removed - moved next to profile name */}

                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                  <div className="relative group">
                    <div className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt={userName} className="w-10 h-10 rounded-full object-cover" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#006D33] to-[#005228] flex items-center justify-center text-white font-semibold">
                          {userName.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <span className="font-medium text-gray-900">{userName}</span>
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>

                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                      <Link href="/customer/profil" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">
                        Edit Profil
                      </Link>
                      <hr className="my-2" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50"
                      >
                        Keluar
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link 
                  href="/customer/masuk" 
                  className="text-gray-700 hover:text-gray-900 font-medium px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 transition-all"
                >
                  Masuk
                </Link>
                <Link
                  href="/customer/daftar"
                  className="bg-[#006D33] text-white px-6 py-2 rounded-full hover:bg-[#005228] transition-colors font-medium"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <Link href={homeLink} className={(pathname === "/" || pathname === "/dashboard") ? "text-[#006D33] hover:text-[#005228] font-bold" : "text-gray-700 hover:text-gray-900 font-medium"}>
                Beranda
              </Link>
              <Link href="/customer/menu" className={pathname === "/customer/menu" ? "text-[#006D33] hover:text-[#005228] font-bold" : "text-gray-700 hover:text-gray-900 font-medium"}>
                Menu
              </Link>
              <Link href="/customer/tentang-kami" className={pathname === "/customer/tentang-kami" ? "text-[#006D33] hover:text-[#005228] font-bold" : "text-gray-700 hover:text-gray-900 font-medium"}>
                Tentang Kami
              </Link>
              <Link href="/customer/kontak" className={pathname === "/customer/kontak" ? "text-[#006D33] hover:text-[#005228] font-bold" : "text-gray-700 hover:text-gray-900 font-medium"}>
                Kontak
              </Link>
              {user ? (
                <>
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                      {user.photoURL ? (
                      <img src={user.photoURL} alt={userName} className="w-12 h-12 rounded-full object-cover" />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#006D33] to-[#005228] flex items-center justify-center text-white font-semibold text-lg">
                        {userName.charAt(0).toUpperCase()}
                      </div>
                    )}
                      <div>
                        <div className="font-semibold text-gray-900">{userName}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Link href="/customer/profil" className="text-gray-700 hover:text-[#006D33] font-medium py-2">
                        Edit Profil
                      </Link>
                      <Link href="/customer/pesanan" className="text-gray-700 hover:text-[#006D33] font-medium py-2">
                        Pesanan Saya
                      </Link>
                      <Link href="/customer/keranjang" className="text-gray-700 hover:text-[#006D33] font-medium py-2 flex items-center gap-2">
                        Keranjang
                        {cartItemCount > 0 && (
                          <span className="bg-[#FFE600] text-black text-xs font-bold px-2 py-0.5 rounded-full">
                            {cartItemCount}
                          </span>
                        )}
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="text-left text-red-600 hover:text-red-700 font-medium py-2 mt-2 border-t border-gray-200"
                      >
                        Keluar
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <Link href="/customer/masuk" className={pathname === "/customer/masuk" ? "text-[#006D33] hover:text-[#005228] font-bold" : "text-gray-700 hover:text-gray-900 font-medium"}>
                    Masuk
                  </Link>
                  <Link
                    href="/customer/daftar"
                    className="bg-[#006D33] text-white px-6 py-2 rounded-full hover:bg-[#005228] transition-colors font-medium text-center"
                  >
                    Daftar
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
