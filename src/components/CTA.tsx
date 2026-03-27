import { motion } from "motion/react";
import { ShoppingCart, MapPin } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-32 relative bg-neon-red overflow-hidden clip-diagonal">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 mix-blend-multiply">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiMwMDAiLz48L3N2Zz4=')] bg-repeat" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tighter text-black mb-6">
            Ready To Boost?
          </h2>
          <p className="text-2xl text-black/80 font-bold mb-10">
            Limited time offer: Get 20% off your first case.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-black text-white font-bold text-xl uppercase tracking-wider rounded-sm flex items-center gap-3 w-full sm:w-auto justify-center hover:bg-gray-900 transition-colors shadow-2xl"
            >
              <ShoppingCart className="w-6 h-6" />
              Buy Online
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-transparent border-4 border-black text-black font-bold text-xl uppercase tracking-wider rounded-sm flex items-center gap-3 w-full sm:w-auto justify-center hover:bg-black hover:text-white transition-colors"
            >
              <MapPin className="w-6 h-6" />
              Locate Store
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
