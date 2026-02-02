import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import HeroSection from "./components/hero/HeroSection";
import ProductShowcase from "./components/ProductShowcase";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <section id="features">
        <ProductShowcase />
      </section>
      <Footer />
    </main>
  );
}
