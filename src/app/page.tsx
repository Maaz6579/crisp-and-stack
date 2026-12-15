import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoCombos from "@/components/BentoCombos";
import MenuSection from "@/components/MenuSection";
import DealsAndLocations from "@/components/DealsAndLocations";
import Footer from "@/components/Footer";
import CustomizerModal from "@/components/CustomizerModal";
import CartDrawer from "@/components/CartDrawer";
import OrderConfirmationModal from "@/components/OrderConfirmationModal";
import FloatingCartPill from "@/components/FloatingCartPill";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-cream-100 relative">
      {/* Sticky Header & Ticker */}
      <Navbar />

      {/* Main Experience */}
      <div className="flex-1">
        <Hero />
        <BentoCombos />
        <MenuSection />
        <DealsAndLocations />
      </div>

      {/* Flagship Editorial Footer */}
      <Footer />

      {/* Interactive Overlays & Modals */}
      <CustomizerModal />
      <CartDrawer />
      <OrderConfirmationModal />
      <FloatingCartPill />
    </main>
  );
}
