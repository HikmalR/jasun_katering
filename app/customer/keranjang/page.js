"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useCart } from "@/lib/cart-context";
import { createOrder } from "@/lib/orders";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function KeranjangPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { cartItems, updateQuantity, removeFromCart, updateNotes, clearCart } = useCart();
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [eventType, setEventType] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/customer/masuk");
    }
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat keranjang...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const handleQuantityChange = (id, delta) => {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;
    
    const newQty = item.quantity + delta;
    if (newQty >= (item.minOrder || 1)) {
      updateQuantity(id, newQty);
    }
  };

  const handleDeleteItem = (id) => {
    removeFromCart(id);
  };

  const handleNotesChange = (id, notes) => {
    updateNotes(id, notes);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const serviceFee = 10000;
  const dpPercentage = 0.1;
  const dpAmount = Math.ceil((subtotal + serviceFee) * dpPercentage);
  const estimatedTotal = subtotal + serviceFee;
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleProceedToPayment = async () => {
    if (!deliveryDate || !deliveryTime || !eventType || !deliveryAddress) {
      alert("Mohon lengkapi semua informasi jadwal dan lokasi pengiriman");
      return;
    }

    setIsSaving(true);

    const orderData = {
      userId: user.uid,
      items: cartItems.map(item => ({
        menuId: item.id,
        name: item.name,
        description: item.description,
        image: item.image || null,
        price: item.price,
        quantity: item.quantity,
        unit: item.unit,
        notes: item.notes || "",
      })),
      delivery: {
        date: deliveryDate,
        time: deliveryTime,
        eventType: eventType,
        address: deliveryAddress,
      },
      payment: {
        subtotal,
        serviceFee,
        dpAmount,
        dpPercentage,
        totalAmount: estimatedTotal,
        remainingAmount: estimatedTotal - dpAmount,
      },
    };

    const result = await createOrder(orderData);
    setIsSaving(false);

    if (result.success) {
      // Clear cart after successfully creating the order so items
      // aren't left in cart when user is redirected to pembayaran-dp
      try {
        clearCart();
      } catch (e) {
        console.error("Error clearing cart after order creation:", e);
      }

      localStorage.setItem("currentOrderId", result.orderId);
      router.push(`/customer/pembayaran-dp?orderId=${result.orderId}`);
    } else {
      alert("Gagal membuat pesanan. Silakan coba lagi.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#006D33] text-white flex items-center justify-center text-sm font-semibold">01</div>
                  <span className="text-sm font-semibold text-[#006D33] whitespace-nowrap">Keranjang</span>
                </div>
                <div className="w-8 h-0.5 bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-semibold">02</div>
                  <span className="text-sm text-gray-600 whitespace-nowrap">DP</span>
                </div>
                <div className="w-8 h-0.5 bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-semibold">03</div>
                  <span className="text-sm text-gray-600 whitespace-nowrap">Progress</span>
                </div>
                <div className="w-8 h-0.5 bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-semibold">04</div>
                  <span className="text-sm text-gray-600 whitespace-nowrap">Pelunasan</span>
                </div>
                <div className="w-8 h-0.5 bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-semibold">05</div>
                  <span className="text-sm text-gray-600 whitespace-nowrap">Dikirim</span>
                </div>
                <div className="w-8 h-0.5 bg-gray-300"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-sm font-semibold">06</div>
                  <span className="text-sm text-gray-600 whitespace-nowrap">Selesai</span>
                </div>
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-8">Keranjang Saya</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Item Pesanan</h2>
                
                {cartItems.length === 0 ? (
                  <div className="text-center py-12">
                    <svg className="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <p className="text-gray-500 text-lg mb-4">Keranjang Anda kosong</p>
                    <Link href="/customer/menu" className="inline-block bg-[#006D33] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#005228] transition-colors">
                      Lihat Menu
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex gap-4">
                          <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                                <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                                <p className="text-lg font-bold text-[#006D33]">
                                  Rp {item.price.toLocaleString('id-ID')} / {item.unit}
                                </p>
                              </div>
                              <button
                                onClick={() => handleDeleteItem(item.id)}
                                className="text-red-600 hover:text-red-700 p-2"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>

                            <div className="flex items-center gap-4 mb-3">
                              <button
                                onClick={() => handleQuantityChange(item.id, -1)}
                                disabled={item.quantity <= item.minOrder}
                                className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-[#006D33] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                </svg>
                              </button>
                              <input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => {
                                  const val = parseInt(e.target.value) || item.minOrder;
                                  if (val >= item.minOrder) {
                                    handleQuantityChange(item.id, val - item.quantity);
                                  }
                                }}
                                className="w-16 text-center font-semibold border-2 border-gray-300 rounded-lg py-1 focus:outline-none focus:border-[#006D33]"
                              />
                              <button
                                onClick={() => handleQuantityChange(item.id, 1)}
                                className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-[#006D33] transition-colors"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                              </button>
                              <span className="text-sm text-gray-600">
                                Min. {item.minOrder} {item.unit}
                              </span>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Catatan untuk item ini (opsional)</label>
                              <input
                                type="text"
                                value={item.notes}
                                onChange={(e) => handleNotesChange(item.id, e.target.value)}
                                placeholder="Contoh: Tanpa pedas, porsi extra, dll"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Jadwal & Lokasi Pengiriman</h2>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Tanggal Pengiriman <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="date"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">
                        Waktu Pengiriman <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="time"
                        value={deliveryTime}
                        onChange={(e) => setDeliveryTime(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Jenis Pesanan <span className="text-red-600">*</span>
                    </label>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
                      required
                    >
                      <option value="">Pilih jenis acara</option>
                      <option value="Acara Kantor / Corporate">Acara Kantor / Corporate</option>
                      <option value="Pernikahan">Pernikahan</option>
                      <option value="Ulang Tahun">Ulang Tahun</option>
                      <option value="Syukuran">Syukuran</option>
                      <option value="Arisan">Arisan</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Alamat Pengiriman Lengkap <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Masukkan alamat lengkap termasuk nama jalan, nomor, RT/RW, kelurahan, kecamatan, kota"
                      rows={4}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#006D33] focus:border-transparent resize-none"
                      required
                    />
                    <p className="text-sm text-gray-600 mt-1">
                      Pastikan alamat lengkap dan mudah ditemukan untuk memudahkan pengiriman
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Ringkasan Pesanan</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal Item ({totalQuantity})</span>
                    <span className="font-semibold">Rp {subtotal.toLocaleString('id-ID')}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-700">
                    <span>Biaya Layanan</span>
                    <span className="font-semibold">Rp {serviceFee.toLocaleString('id-ID')}</span>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-gray-700 mb-1">
                      <span>Uang Muka (DP 10%)</span>
                      <span className="font-semibold text-[#006D33]">Rp {dpAmount.toLocaleString('id-ID')}</span>
                    </div>
                    <p className="text-xs text-gray-500">Dibayar sekarang untuk konfirmasi pesanan</p>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold text-gray-900">Estimasi Total Harga</span>
                      <span className="font-bold text-xl text-gray-900">Rp {estimatedTotal.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/customer/menu"
                  className="block w-full text-center bg-white border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:border-[#006D33] hover:text-[#006D33] transition-colors"
                >
                  Kembali ke Menu
                </Link>
              </div>
            </div>
          </div>

          {totalQuantity >= 500 && (
            <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="text-sm font-semibold text-yellow-800 mb-1">Perhatian: Pesanan Besar</h3>
                  <p className="text-sm text-yellow-700">
                    Pesanan Anda lebih dari 500 porsi. Mohon pesan minimal 3 hari sebelum tanggal acara untuk memastikan kualitas dan ketersediaan bahan.
                  </p>
                </div>
              </div>
            </div>
          )}

          {cartItems.length > 0 && (
            <div className="mt-6">
              <button
                onClick={handleProceedToPayment}
                disabled={isSaving}
                className="w-full bg-[#006D33] text-white font-bold py-4 rounded-lg hover:bg-[#005228] transition-colors text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? "Memproses pesanan..." : "Lanjut ke Pembayaran DP"}
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
