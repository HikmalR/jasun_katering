import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import MenuSection from "@/components/MenuSection";
import HowToOrder from "@/components/HowToOrder";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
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
