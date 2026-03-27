import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/90 backdrop-blur-md py-4 border-b border-white/10" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 z-50">
          <Zap className="w-8 h-8 text-neon-red fill-current" />
          <span className="font-display text-3xl uppercase tracking-widest text-white">SURGE</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-bold uppercase tracking-widest hover:text-neon-red transition-colors">Flavors</a>
          <a href="#" className="text-sm font-bold uppercase tracking-widest hover:text-neon-red transition-colors">Why Surge</a>
          <a href="#" className="text-sm font-bold uppercase tracking-widest hover:text-neon-red transition-colors">Community</a>
          <button className="px-6 py-2 bg-neon-red text-white font-bold uppercase tracking-wider text-sm hover:bg-red-600 transition-colors rounded-sm">
            Buy Now
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden z-50 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 right-0 h-screen bg-black flex flex-col items-center justify-center gap-8 z-40"
            >
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-display uppercase tracking-widest hover:text-neon-red transition-colors">Flavors</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-display uppercase tracking-widest hover:text-neon-red transition-colors">Why Surge</a>
              <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-display uppercase tracking-widest hover:text-neon-red transition-colors">Community</a>
              <button className="px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-wider text-xl hover:bg-red-600 transition-colors rounded-sm mt-4">
                Buy Now
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
