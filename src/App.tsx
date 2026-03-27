import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import USP from "./components/USP";
import SocialProof from "./components/SocialProof";
import Engagement from "./components/Engagement";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-deep-black text-white font-sans selection:bg-neon-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <USP />
        <SocialProof />
        <Engagement />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
