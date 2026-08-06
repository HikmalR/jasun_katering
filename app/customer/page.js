"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import Header from "@/components/Header";
import Hero from "./landing-components/Hero";
import WhyChooseUs from "./landing-components/WhyChooseUs";
import MenuSection from "./landing-components/MenuSection";
import HowToOrder from "./landing-components/HowToOrder";
import Testimonials from "./landing-components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      router.push("/customer/dashboard");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#006D33] mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <MenuSection />
        <HowToOrder />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
