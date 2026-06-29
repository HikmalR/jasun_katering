"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
            <Link href="/" className="text-[#006D33] hover:text-[#005228] font-medium">
              Beranda
            </Link>
            <Link href="/menu" className="text-gray-700 hover:text-gray-900 font-medium">
              Menu
            </Link>
            <Link href="/tentang-kami" className="text-gray-700 hover:text-gray-900 font-medium">
              Tentang Kami
            </Link>
            <Link href="/kontak" className="text-gray-700 hover:text-gray-900 font-medium">
              Kontak
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link 
              href="/masuk" 
              className="text-gray-700 hover:text-gray-900 font-medium px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 transition-all"
            >
              Masuk
            </Link>
            <Link
              href="/daftar"
              className="bg-[#006D33] text-white px-6 py-2 rounded-full hover:bg-[#005228] transition-colors font-medium"
            >
              Daftar
            </Link>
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
              <Link href="/" className="text-[#006D33] hover:text-[#005228] font-medium">
                Beranda
              </Link>
              <Link href="/menu" className="text-gray-700 hover:text-gray-900 font-medium">
                Menu
              </Link>
              <Link href="/tentang-kami" className="text-gray-700 hover:text-gray-900 font-medium">
                Tentang Kami
              </Link>
              <Link href="/kontak" className="text-gray-700 hover:text-gray-900 font-medium">
                Kontak
              </Link>
              <Link href="/masuk" className="text-gray-700 hover:text-gray-900 font-medium">
                Masuk
              </Link>
              <Link
                href="/daftar"
                className="bg-[#006D33] text-white px-6 py-2 rounded-full hover:bg-[#005228] transition-colors font-medium text-center"
              >
                Daftar
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
