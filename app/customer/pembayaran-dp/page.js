"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/auth-context";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { uploadPaymentProof, updatePaymentMethod, updateOrderStatus, getOrderById, deleteOrder } from "@/lib/orders";
import { database } from "@/lib/firebase";
import { ref, onValue } from "firebase/database";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConfirmModal from "@/components/ConfirmModal";
import InfoModal from "@/components/InfoModal";

export const dynamic = 'force-dynamic';

const DP_COUNTDOWN_SECONDS = 45 * 60;

function PembayaranDPContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("transfer");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(DP_COUNTDOWN_SECONDS);
  const [isDragging, setIsDragging] = useState(false);
  const [orderId, setOrderId] = useState(searchParams.get("orderId") || null);
  const [orderData, setOrderData] = useState(null);
  const [isLoadingOrder, setIsLoadingOrder] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [showSuccessInfo, setShowSuccessInfo] = useState(false);
  const [infoTitle, setInfoTitle] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [hasExpired, setHasExpired] = useState(false);
  const [isDpVerified, setIsDpVerified] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/customer/masuk");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (isDpVerified) return;
    
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isDpVerified]);

  useEffect(() => {
    async function loadOrder() {
      const orderIdFromParam = searchParams.get("orderId");
      const storedOrderId = localStorage.getItem("currentOrderId");
      const finalOrderId = orderIdFromParam || storedOrderId;
      
      if (!finalOrderId) {
        alert("Order tidak ditemukan. Silakan buat pesanan baru.");
        router.push("/customer/keranjang");
        return;
      }

      if (orderIdFromParam && orderIdFromParam !== storedOrderId) {
        localStorage.setItem("currentOrderId", orderIdFromParam);
      }
      setOrderId(finalOrderId);

      const orderDeadlineKey = `orderDeadline_${finalOrderId}`;
      let deadline = localStorage.getItem(orderDeadlineKey);

      if (!deadline) {
        const newDeadline = Date.now() + DP_COUNTDOWN_SECONDS * 1000;
        deadline = newDeadline.toString();
        localStorage.setItem(orderDeadlineKey, deadline);
      }

      const deadlineMs = Number(deadline);
      const remainingSeconds = Math.max(0, Math.ceil((deadlineMs - Date.now()) / 1000));
      setTimeRemaining(remainingSeconds);

      const result = await getOrderById(finalOrderId);
      
      if (result.success) {
        if (result.order.userId !== user.uid) {
          alert("Anda tidak memiliki akses ke pesanan ini.");
          router.push("/customer");
          return;
        }

        if (result.order.payment?.dpPayment?.status === "rejected") {
          router.push(`/customer/pembayaran-ditolak?orderId=${finalOrderId}&type=dp`);
          return;
        }

        setOrderData(result.order);
      } else {
        alert("Gagal memuat data pesanan.");
        router.push("/customer/keranjang");
      }
      
      setIsLoadingOrder(false);
    }

    if (!authLoading && user) {
      loadOrder();
    }
  }, [authLoading, user, router, searchParams]);

  useEffect(() => {
    if (!orderId || !user) return;

    const orderRef = ref(database, `orders/${orderId}`);
    const unsubscribe = onValue(orderRef, (snapshot) => {
      if (snapshot.exists()) {
        const order = snapshot.val();
        setOrderData(order);
        
        const isReupload = searchParams.get("reupload") === "true";
        
        if (order.payment?.dpPayment?.status === "rejected" && !isReupload) {
          router.push(`/customer/pembayaran-ditolak?orderId=${orderId}&type=dp`);
          return;
        }
        
        if (order.status === "dp_verified" || order.status === "in_progress" || order.status === "completed") {
          setIsDpVerified(true);
          setTimeRemaining(0);
          const orderDeadlineKey = `orderDeadline_${orderId}`;
          localStorage.removeItem(orderDeadlineKey);
        }
      }
    });

    return () => unsubscribe();
  }, [orderId, user, router, searchParams]);

  useEffect(() => {
    if (timeRemaining !== 0 || !orderId || hasExpired || !user) return;

    const expireOrder = async () => {
      setHasExpired(true);
      const result = await deleteOrder(orderId, user.uid);
      localStorage.removeItem("currentOrderId");
      localStorage.removeItem(`orderDeadline_${orderId}`);

      if (result.success) {
        setInfoTitle("Waktu Habis");
        setInfoMessage("Waktu pembayaran telah habis, pesanan Anda telah dihapus dari sistem.");
        setShowSuccessInfo(true);
      } else {
        alert("Gagal menghapus pesanan setelah waktu habis. Silakan coba lagi.");
      }
    };

    expireOrder();
  }, [timeRemaining, orderId, user, hasExpired]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File maksimal 5MB");
      return;
    }

    setIsUploading(true);
    const result = await uploadToCloudinary(file, "payment-proofs");
    setIsUploading(false);

    if (result.success) {
      setUploadedFile({
        name: file.name,
        size: file.size,
        url: result.url,
      });
    } else {
      alert("Gagal mengunggah file. Silakan coba lagi.");
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File maksimal 5MB");
      return;
    }

    setIsUploading(true);
    const result = await uploadToCloudinary(file, "payment-proofs");
    setIsUploading(false);

    if (result.success) {
      setUploadedFile({
        name: file.name,
        size: file.size,
        url: result.url,
      });
    } else {
      alert("Gagal mengunggah file. Silakan coba lagi.");
    }
  };

  const handleCopyAccountNumber = () => {
    navigator.clipboard.writeText("1670001170959");
    alert("Nomor rekening berhasil disalin!");
  };

  const handleConfirmPayment = async () => {
    if (!uploadedFile || !uploadedFile.url) {
      alert("Silakan unggah bukti transfer terlebih dahulu");
      return;
    }

    if (!orderId) {
      alert("Order ID tidak ditemukan");
      return;
    }

    setIsUploading(true);

    const methodResult = await updatePaymentMethod(orderId, activeTab);
    const proofResult = await uploadPaymentProof(orderId, uploadedFile.url, "dp");
    const statusResult = await updateOrderStatus(orderId, "awaiting_dp_verification");

    setIsUploading(false);

    if (methodResult.success && proofResult.success && statusResult.success) {
      localStorage.setItem("currentOrderId", orderId);
      router.push("/customer/konfirmasi-pembayaran");
    } else {
      alert("Gagal menyimpan bukti pembayaran. Silakan coba lagi.");
    }
  };

  const handleCancelOrder = () => {
    setShowCancelConfirm(true);
  };

  const confirmCancelOrder = async () => {
    if (!orderId) {
      alert("Order ID tidak ditemukan");
      setShowCancelConfirm(false);
      return;
    }

    setIsUploading(true);
    const result = await deleteOrder(orderId, user.uid);
    setIsUploading(false);
    setShowCancelConfirm(false);

    if (result.success) {
      localStorage.removeItem("currentOrderId");
      localStorage.removeItem(`orderDeadline_${orderId}`);
      setInfoTitle("Pesanan Dibatalkan");
      setInfoMessage("Pesanan Anda telah dihapus. Anda akan diarahkan kembali ke beranda.");
      setShowSuccessInfo(true);
    } else {
      alert("Gagal membatalkan pesanan. Silakan coba lagi.");
    }
  };

  const closeCancelConfirm = () => {
    setShowCancelConfirm(false);
  };

  if (authLoading || isLoadingOrder) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat halaman pembayaran...</p>
        </div>
      </div>
    );
  }

  if (!user || !orderData) return null;

  const dpAmount = orderData.payment.dpAmount;
  const totalAmount = orderData.payment.totalAmount;
  const remainingAmount = orderData.payment.remainingAmount;
  const orderItems = Object.values(orderData.items || {});
  const eventDetails = {
    date: orderData.delivery.date,
    time: orderData.delivery.time,
    location: orderData.delivery.address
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
                  <div className="w-8 h-8 rounded-full bg-[#006D33] text-white flex items-center justify-center text-sm font-semibold">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-[#006D33] whitespace-nowrap">Keranjang</span>
                </div>
                <div className="w-8 h-0.5 bg-[#006D33]"></div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#006D33] text-white flex items-center justify-center text-sm font-semibold">02</div>
                  <span className="text-sm font-semibold text-[#006D33] whitespace-nowrap">DP</span>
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

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Pembayaran Uang Muka (DP)</h1>
          <p className="text-gray-600 mb-8">Selesaikan pembayaran DP 10% untuk mengonfirmasi pesanan Anda.</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">TOTAL TAGIHAN DP (10%)</p>
                    <h2 className="text-4xl font-bold text-[#006D33]">Rp {dpAmount.toLocaleString('id-ID')}</h2>
                  </div>
                  {isDpVerified ? (
                    <div className="bg-green-500 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      DP Terverifikasi
                    </div>
                  ) : (
                    <div className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-bold flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {formatTime(timeRemaining)}
                    </div>
                  )}
                </div>

                {isDpVerified ? (
                  <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-lg">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <p className="text-sm text-green-700">
                        Pembayaran DP Anda telah diverifikasi oleh admin! Pesanan Anda akan segera diproses.
                      </p>
                    </div>
                  </div>
                ) : orderData?.payment?.dpPayment?.status === "rejected" ? (
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <div>
                        <p className="text-sm font-bold text-red-900 mb-1">Bukti Pembayaran Ditolak</p>
                        <p className="text-sm text-red-800 mb-2">
                          {orderData?.payment?.dpPayment?.rejectionReason || "Bukti pembayaran sebelumnya tidak dapat diverifikasi."}
                        </p>
                        <p className="text-sm text-red-700">
                          Silakan unggah ulang bukti pembayaran yang valid di bawah ini.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-lg">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      <p className="text-sm text-blue-700">
                        Harap lakukan pembayaran sebelum batas waktu berakhir untuk menghindari pembatalan otomatis oleh sistem kami.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="border-b border-gray-200">
                  <div className="flex">
                    <button
                      onClick={() => setActiveTab("transfer")}
                      className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                        activeTab === "transfer"
                          ? "text-[#006D33] border-b-2 border-[#006D33] bg-green-50"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      Transfer Bank
                    </button>
                    <button
                      onClick={() => setActiveTab("qris")}
                      className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                        activeTab === "qris"
                          ? "text-[#006D33] border-b-2 border-[#006D33] bg-green-50"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      QRIS
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  {activeTab === "transfer" ? (
                    <div className="space-y-6">
                      <div className="bg-gray-50 rounded-lg p-6">
                        <p className="text-sm text-gray-600 mb-2">NOMOR REKENING</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="bg-white p-2 rounded">
                              <span className="font-bold text-blue-600 text-lg">Mandiri</span>
                            </div>
                            <div>
                              <p className="text-2xl font-bold text-gray-900">1-670-001-170959</p>
                              <p className="text-sm text-gray-600">a.n Warti Sugiarti</p>
                            </div>
                          </div>
                          <button
                            onClick={handleCopyAccountNumber}
                            className="p-2 text-[#006D33] hover:bg-green-50 rounded-lg transition-colors"
                          >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-bold text-gray-900 mb-3">Instruksi Pembayaran:</h3>
                        <ol className="space-y-3">
                          <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-[#006D33] text-white rounded-full flex items-center justify-center text-sm font-semibold">1</span>
                            <p className="text-gray-700">Lakukan transfer sesuai nominal yang tertera (Rp {dpAmount.toLocaleString('id-ID')}) ke rekening Mandiri di atas.</p>
                          </li>
                          <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-[#006D33] text-white rounded-full flex items-center justify-center text-sm font-semibold">2</span>
                            <p className="text-gray-700">Simpan bukti transfer berupa screenshot atau struk fisik dalam format yang jelas.</p>
                          </li>
                          <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-[#006D33] text-white rounded-full flex items-center justify-center text-sm font-semibold">3</span>
                            <p className="text-gray-700">Unggah bukti transfer tersebut pada kolom yang disediakan di bawah ini.</p>
                          </li>
                        </ol>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="flex flex-col items-center">
                        <div className="bg-white p-4 rounded-xl shadow-lg mb-4">
                          <Image
                            src="/png/qris.jpg"
                            alt="QRIS Warung Nasi Jasund"
                            width={300}
                            height={300}
                            className="rounded-lg"
                            priority
                          />
                        </div>
                        <div className="text-center mb-4">
                          <p className="text-gray-600 mb-1">Scan QR Code menggunakan aplikasi mobile banking Anda</p>
                          <p className="text-lg font-bold text-[#006D33]">Nominal: Rp {dpAmount.toLocaleString('id-ID')}</p>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-bold text-gray-900 mb-3">Instruksi Pembayaran QRIS:</h3>
                        <ol className="space-y-3">
                          <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-[#006D33] text-white rounded-full flex items-center justify-center text-sm font-semibold">1</span>
                            <p className="text-gray-700">Buka aplikasi e-wallet Anda (GoPay, OVO, Dana, ShopeePay, dll)</p>
                          </li>
                          <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-[#006D33] text-white rounded-full flex items-center justify-center text-sm font-semibold">2</span>
                            <p className="text-gray-700">Pilih menu "Scan QR" atau "Bayar dengan QRIS"</p>
                          </li>
                          <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-[#006D33] text-white rounded-full flex items-center justify-center text-sm font-semibold">3</span>
                            <p className="text-gray-700">Scan QR Code di atas menggunakan kamera HP Anda</p>
                          </li>
                          <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-[#006D33] text-white rounded-full flex items-center justify-center text-sm font-semibold">4</span>
                            <p className="text-gray-700">Masukkan nominal pembayaran: <strong>Rp {dpAmount.toLocaleString('id-ID')}</strong></p>
                          </li>
                          <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-[#006D33] text-white rounded-full flex items-center justify-center text-sm font-semibold">5</span>
                            <p className="text-gray-700">Konfirmasi pembayaran dan tunggu notifikasi sukses</p>
                          </li>
                          <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-[#006D33] text-white rounded-full flex items-center justify-center text-sm font-semibold">6</span>
                            <p className="text-gray-700">Screenshot bukti pembayaran dari aplikasi Anda</p>
                          </li>
                          <li className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-[#006D33] text-white rounded-full flex items-center justify-center text-sm font-semibold">7</span>
                            <p className="text-gray-700">Unggah bukti pembayaran pada kolom di bawah ini</p>
                          </li>
                        </ol>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="font-bold text-gray-900 mb-4">Unggah Bukti Transfer</h3>
                
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                    isDragging ? 'border-[#006D33] bg-green-50' : 'border-gray-300'
                  }`}
                >
                  {uploadedFile ? (
                    <div className="space-y-3">
                      <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-[#006D33]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{uploadedFile.name}</p>
                        <p className="text-sm text-gray-500">{(uploadedFile.size / 1024).toFixed(2)} KB</p>
                      </div>
                      <button
                        onClick={() => setUploadedFile(null)}
                        className="text-red-600 hover:text-red-700 text-sm font-medium"
                      >
                        Hapus File
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-700 font-medium mb-1">Seret & lepas file di sini atau klik untuk unggah</p>
                        <p className="text-sm text-gray-500">JPG, PNG, PDF (Maks. 5MB)</p>
                      </div>
                      <label className="inline-block">
                        <input
                          type="file"
                          accept="image/jpeg,image/png,application/pdf"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                        <span className="cursor-pointer text-[#006D33] hover:text-[#005228] font-semibold">
                          Pilih File
                        </span>
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleConfirmPayment}
                  disabled={isUploading}
                  className="flex-1 bg-[#006D33] text-white font-bold py-4 rounded-lg hover:bg-[#005228] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isUploading ? "Memproses..." : "Konfirmasi Pembayaran"}
                </button>

                <button
                  onClick={handleCancelOrder}
                  disabled={isDpVerified || isUploading}
                  className="flex-1 bg-white border-2 border-red-600 text-red-600 font-bold py-4 rounded-lg hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Batalkan Pesanan
                </button>

                <button
                  onClick={() => router.push("/customer/keranjang")}
                  className="flex-1 bg-white border-2 border-gray-300 text-gray-700 font-bold py-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Kembali ke Keranjang
                </button>
              </div>
            </div>

            {showCancelConfirm && (
              <ConfirmModal
                title="Apakah Anda ingin membatalkan pesanan?"
                message="Jika Anda membatalkan pesanan, data pesanan akan dihapus sepenuhnya dari sistem."
                confirmText="Ya, batalkan pesanan"
                cancelText="Tidak, kembali"
                onConfirm={confirmCancelOrder}
                onCancel={closeCancelConfirm}
                loading={isUploading}
              />
            )}

            {showSuccessInfo && (
              <InfoModal
                title={infoTitle || "Berhasil"}
                message={infoMessage}
                buttonText="Tutup"
                onClose={() => {
                  setShowSuccessInfo(false);
                  router.push("/customer/dashboard");
                }}
              />
            )}

            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Ringkasan Pesanan</h2>
                
                <div className="space-y-4 mb-6">
                  {orderItems.map((item, index) => (
                    <div key={item.menuId || item.name || index} className="flex gap-3">
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                        <img 
                          src={item.image || item.photo || item.imageUrl || "/png/avatar-placeholder.png"} 
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.name}</h3>
                        <p className="text-xs text-gray-600 mb-1">
                          {item.quantity} {item.unit} x Rp {item.price.toLocaleString('id-ID')}
                        </p>
                        <p className="text-sm font-bold text-[#006D33]">
                          Rp {(item.quantity * item.price).toLocaleString('id-ID')}
                        </p>
                        {item.notes && (
                          <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <p className="text-xs font-semibold text-yellow-800 mb-1">Catatan:</p>
                            <p className="text-xs text-yellow-900 italic">&quot;{item.notes}&quot;</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4 mb-4 space-y-3">
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">TANGGAL ACARA</p>
                      <p className="text-sm text-gray-600">{eventDetails.date}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">WAKTU PENGANTARAN</p>
                      <p className="text-sm text-gray-600">{eventDetails.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">LOKASI</p>
                      <p className="text-sm text-gray-600">{eventDetails.location}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal Item</span>
                    <span className="font-semibold">Rp {(totalAmount - 10000).toLocaleString('id-ID')}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-700">
                    <span>Biaya Layanan</span>
                    <span className="font-semibold">Rp 10.000</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-700 pt-2 border-t border-gray-200">
                    <span>Total Pesanan</span>
                    <span className="font-semibold">Rp {totalAmount.toLocaleString('id-ID')}</span>
                  </div>
                  
                  <div className="flex justify-between text-[#006D33]">
                    <span>DP Dibayar (10%)</span>
                    <span className="font-semibold">Rp {dpAmount.toLocaleString('id-ID')}</span>
                  </div>
                  
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="font-bold text-gray-900">Sisa Pelunasan</span>
                    <span className="font-bold text-xl text-gray-900">Rp {remainingAmount.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function PembayaranDPPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat...</p>
        </div>
      </div>
    }>
      <PembayaranDPContent />
    </Suspense>
  );
}
