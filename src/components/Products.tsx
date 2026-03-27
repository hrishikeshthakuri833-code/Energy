import { motion } from "motion/react";

const products = [
  {
    id: "blood-orange",
    name: "Blood Orange Rush",
    flavor: "Citrus & Tangy",
    benefit: "Explosive Energy",
    color: "from-orange-500 to-neon-red",
    shadow: "hover:shadow-[0_0_30px_rgba(255,0,60,0.5)]",
    image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "midnight-berry",
    name: "Midnight Berry",
    flavor: "Dark Berry Blend",
    benefit: "Laser Focus",
    color: "from-blue-600 to-neon-purple",
    shadow: "hover:shadow-[0_0_30px_rgba(138,43,226,0.5)]",
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "electric-lime",
    name: "Electric Lime",
    flavor: "Sour Lime & Kiwi",
    benefit: "Endurance Boost",
    color: "from-green-400 to-emerald-600",
    shadow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]",
    image: "https://images.unsplash.com/photo-1629203849820-f9368a1b37d4?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Products() {
  return (
    <section className="py-24 bg-dark-gray relative z-10 clip-diagonal-reverse -mt-20 pt-40 pb-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-7xl uppercase tracking-tight mb-4"
          >
            Pick Your <span className="text-neon-red">Poison</span>
          </motion.h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Three distinct flavors. One massive surge of energy. Find the fuel that fits your grind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className={`bg-black rounded-xl p-6 border border-white/5 transition-all duration-300 ${product.shadow} group relative overflow-hidden`}
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className="relative h-64 mb-6 flex items-center justify-center">
                <motion.div 
                  className="w-24 h-48 rounded-full overflow-hidden relative"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-b ${product.color} opacity-80 mix-blend-multiply z-10`} />
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
              </div>

              <div className="text-center relative z-20">
                <h3 className="font-display text-2xl uppercase tracking-wide mb-2">{product.name}</h3>
                <div className="flex flex-col gap-2 mb-6">
                  <span className="text-sm text-gray-400 bg-white/5 py-1 px-3 rounded-full inline-block w-max mx-auto">
                    {product.flavor}
                  </span>
                  <span className={`text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r ${product.color}`}>
                    {product.benefit}
                  </span>
                </div>
                
                <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded font-bold uppercase tracking-wider transition-colors">
                  Select
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
