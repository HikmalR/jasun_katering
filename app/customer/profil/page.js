"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfoModal from "@/components/InfoModal";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { ref as dbRef, update, get } from "firebase/database";
import { database, auth } from "@/lib/firebase";
import { updateProfile, updatePassword, reauthenticateWithCredential, EmailAuthProvider } from "firebase/auth";


export default function ProfilePage() {
  const router = useRouter();
  const { user, loading, logout, refreshUser } = useAuth();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "Laki-laki",
    photoURL: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.push("/customer");
    }

    if (user) {
      const userRef = dbRef(database, `users/${user.uid}`);
      get(userRef)
        .then((snapshot) => {
          const userData = snapshot.exists() ? snapshot.val() : {};
          setFormData(prev => ({
            ...prev,
            fullName: userData.displayName || user.displayName || "",
            email: user.email || "",
            phone: userData.phoneNumber || user.phoneNumber || "",
            gender: userData.gender || "Laki-laki",
            photoURL: userData.photoURL || auth.currentUser?.photoURL || ""
          }));
        })
        .catch((error) => {
          console.error("Error loading profile data:", error);
          setFormData(prev => ({
            ...prev,
            fullName: user.displayName || "",
            email: user.email || "",
            phone: user.phoneNumber || "",
            gender: "Laki-laki",
            photoURL: auth.currentUser?.photoURL || ""
          }));
        });
    }
  }, [user, loading, router]);


  const handleLogout = async () => {
    await logout();
    router.push("/customer");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaveError("");
    setSaveMessage("");
    setSaving(true);

    try {
      const updates = {
        displayName: formData.fullName,
        phoneNumber: formData.phone,
        gender: formData.gender,
      };

      await updateProfile(auth.currentUser, {
        displayName: formData.fullName,
      });

      await update(dbRef(database, `users/${user.uid}`), {
        displayName: formData.fullName,
        phoneNumber: formData.phone,
        gender: formData.gender,
        photoURL: formData.photoURL || null,
      });

      if (formData.newPassword) {
        if (formData.newPassword !== formData.confirmPassword) {
          throw new Error("Kata sandi baru dan konfirmasi tidak cocok.");
        }
        if (!formData.currentPassword) {
          throw new Error("Silakan masukkan kata sandi saat ini untuk mengubah kata sandi.");
        }

        const credential = EmailAuthProvider.credential(auth.currentUser.email, formData.currentPassword);
        await reauthenticateWithCredential(auth.currentUser, credential);
        await updatePassword(auth.currentUser, formData.newPassword);
      }

      await refreshUser();
      setSaveMessage("Profil berhasil disimpan.");
      setModalMessage("Perubahan profil berhasil disimpan.");
      setIsModalOpen(true);
      setFormData(prev => ({ ...prev, currentPassword: "", newPassword: "", confirmPassword: "" }));
    } catch (error) {
      console.error(error);
      setSaveError(error.message || "Terjadi kesalahan saat menyimpan profil.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33]"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF5]">
      <Header />
      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Edit Profil</h1>
          {isModalOpen && (
            <InfoModal
              title="Berhasil"
              message={modalMessage}
              buttonText="Tutup"
              onClose={() => {
                setIsModalOpen(false);
                router.push("/customer");
              }}
            />
          )}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside className="lg:col-span-1">
              <nav className="bg-white rounded-xl shadow-sm p-4">
                <button
                  className="w-full text-left px-4 py-3 rounded-lg mb-2 bg-[#006D33] text-white"
                >
                  Informasi Pribadi
                </button>
                <hr className="my-4 border-gray-200" />
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                >
                  Keluar
                </button>
              </nav>
            </aside>

            <div className="lg:col-span-3">
                <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-8">
                  <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                    <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                      <img src={formData.photoURL || (formData.fullName ? `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.fullName)}&background=006D33&color=ffffff&size=128` : "/png/avatar-placeholder.png")} alt="avatar" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-gray-900">{formData.fullName || "User"}</h2>
                      <p className="text-gray-600">{formData.email}</p>
                      <div className="mt-3">
                        <label className="inline-block px-4 py-2 bg-[#006D33] text-white text-sm font-semibold rounded-lg hover:bg-[#005228] cursor-pointer">
                          Unggah Foto Baru
                          <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                            const file = e.target.files && e.target.files[0];
                            if (!file) return;
                            try {
                              const res = await uploadToCloudinary(file, "profile-photos");
                              if (res.success) {
                                const url = res.url;
                                // update firebase auth profile and database
                                try {
                                  await updateProfile(auth.currentUser, { photoURL: url });
                                } catch (err) {
                                  console.warn("Failed to update auth profile:", err);
                                }
                                try {
                                  await update(dbRef(database, `users/${user.uid}`), { photoURL: url });
                                  await refreshUser();
                                } catch (err) {
                                  console.warn("Failed to update database user:", err);
                                }
                                setFormData(prev => ({ ...prev, photoURL: url }));
                                setModalMessage("Foto profil berhasil diperbarui.");
                                setIsModalOpen(true);
                              } else {
                                alert("Gagal mengunggah foto: " + (res.error || "Unknown"));
                              }
                            } catch (err) {
                              console.error(err);
                              alert("Terjadi kesalahan saat mengunggah foto.");
                            }
                          }} />
                        </label>
                        <p className="text-xs text-gray-500 mt-2">Format JPG, PNG atau GIF. Maksimal 2MB</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Informasi Pribadi</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
                          placeholder="Masukkan nama lengkap"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Alamat Email</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                          disabled
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nomor Telepon</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
                          placeholder="+62 81234567890"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Kelamin</label>
                        <select
                          value={formData.gender}
                          onChange={(e) => setFormData({...formData, gender: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
                        >
                          <option value="Laki-laki">Laki-laki</option>
                          <option value="Perempuan">Perempuan</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Alamat Pengiriman Utama removed as requested */}

                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Keamanan Akun</h3>
                    <div className="grid grid-cols-1 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Kata Sandi Saat Ini</label>
                        <input
                          type="password"
                          value={formData.currentPassword}
                          onChange={(e) => setFormData({...formData, currentPassword: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
                          placeholder="Masukkan kata sandi saat ini"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Kata Sandi Baru</label>
                        <input
                          type="password"
                          value={formData.newPassword}
                          onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
                          placeholder="Minimal 8 karakter"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Konfirmasi Kata Sandi Baru</label>
                        <input
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006D33] focus:border-transparent"
                          placeholder="Ulangi kata sandi baru"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    {saveMessage && <p className="text-sm text-green-600">{saveMessage}</p>}
                    {saveError && <p className="text-sm text-red-600">{saveError}</p>}
                  </div>
                  <div className="flex gap-4 justify-end pt-6 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={() => router.push("/customer/dashboard")}
                      className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      BATAL
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className={`px-8 py-3 text-white font-semibold rounded-lg transition-colors ${saving ? "bg-gray-400 cursor-not-allowed" : "bg-[#006D33] hover:bg-[#005228]"}`}
                    >
                      {saving ? "MENYIMPAN..." : "SIMPAN PERUBAHAN"}
                    </button>
                  </div>
                </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
