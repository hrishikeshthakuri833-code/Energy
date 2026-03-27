import { motion } from "motion/react";
import { Zap, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-deep-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop" 
          alt="High energy background" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-red/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 z-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="font-display text-7xl md:text-9xl tracking-tighter uppercase mb-4 text-white leading-none">
            Unleash The <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-red to-neon-purple text-shadow-neon">Energy</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 font-medium max-w-2xl mx-auto">
            Zero sugar. Maximum focus. The ultimate fuel for those who never stop.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 0, 60, 0.6)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-neon-red text-white font-bold text-lg uppercase tracking-wider rounded-sm flex items-center gap-2 w-full sm:w-auto justify-center transition-colors hover:bg-red-600"
            >
              <Zap className="w-5 h-5 fill-current" />
              Buy Now
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold text-lg uppercase tracking-wider rounded-sm flex items-center gap-2 w-full sm:w-auto justify-center transition-colors hover:border-white"
            >
              <MapPin className="w-5 h-5" />
              Find Near You
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Can */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-16 relative"
        >
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotateZ: [0, 2, -2, 0]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="relative w-48 h-96 md:w-64 md:h-[500px]">
              {/* Placeholder for a 3D can or high-res image */}
              <div className="absolute inset-0 bg-gradient-to-br from-dark-gray to-black rounded-full border-4 border-neon-red/30 box-shadow-neon overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1622543925917-763c34d1a86e?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-50 mix-blend-overlay" referrerPolicy="no-referrer"></div>
                <div className="z-10 text-center transform -rotate-90">
                  <span className="font-display text-6xl tracking-widest text-white opacity-90">SURGE</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Ground shadow */}
          <motion.div 
            animate={{ 
              scale: [1, 0.8, 1],
              opacity: [0.5, 0.2, 0.5]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-32 h-4 bg-black rounded-[100%] mx-auto mt-8 blur-md"
          />
        </motion.div>
      </div>
    </section>
  );
}
