"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
} from "firebase/auth";
import { ref, set, get } from "firebase/database";
import { auth, database } from "./firebase";

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = ref(database, `users/${firebaseUser.uid}`);
        const snapshot = await get(userRef);
        
        let role = 'customer';
        if (snapshot.exists()) {
          role = snapshot.val().role || 'customer';
        }
        
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName || "",
          phoneNumber: firebaseUser.phoneNumber || "",
          photoURL: firebaseUser.photoURL || "",
          role: role,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signup = async (email, password, fullName, whatsapp) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: fullName
      });

      await set(ref(database, `users/${user.uid}`), {
        uid: user.uid,
        email: user.email,
        displayName: fullName,
        whatsapp: whatsapp,
        role: 'customer',
        createdAt: new Date().toISOString()
      });

      setUser({
        uid: user.uid,
        email: user.email,
        displayName: fullName,
        phoneNumber: user.phoneNumber || "",
        photoURL: user.photoURL || "",
      });

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const refreshUser = async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    const firebaseUser = auth.currentUser;
    const userRef = ref(database, `users/${firebaseUser.uid}`);
    const snapshot = await get(userRef);
    let role = 'customer';
    if (snapshot.exists()) {
      role = snapshot.val().role || 'customer';
    }
    setUser({
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      displayName: firebaseUser.displayName || "",
      phoneNumber: firebaseUser.phoneNumber || "",
      photoURL: firebaseUser.photoURL || "",
      role,
    });
  };

  const login = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (error) {
      let errorMessage = "Terjadi kesalahan saat login";
      
      if (error.code === "auth/user-not-found") {
        errorMessage = "Email tidak terdaftar";
      } else if (error.code === "auth/wrong-password") {
        errorMessage = "Password salah";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Format email tidak valid";
      } else if (error.code === "auth/invalid-credential") {
        errorMessage = "Email atau password salah";
      }
      
      return { success: false, error: errorMessage };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const googleUser = result.user;
      
      const userRef = ref(database, `users/${googleUser.uid}`);
      const snapshot = await get(userRef);
      
      let isNewUser = false;
      
      if (!snapshot.exists()) {
        await set(userRef, {
          uid: googleUser.uid,
          email: googleUser.email,
          displayName: googleUser.displayName || "",
          whatsapp: "",
          role: 'customer',
          createdAt: new Date().toISOString()
        });
        isNewUser = true;
      }
      
      return { success: true, isNewUser };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    loading,
    signup,
    login,
    loginWithGoogle,
    logout,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
