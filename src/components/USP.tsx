import { motion } from "motion/react";
import { Zap, Brain, Battery, Flame } from "lucide-react";

const benefits = [
  {
    icon: <Zap className="w-8 h-8 text-neon-red" />,
    title: "Instant Rush",
    description: "Hits fast. No waiting around. Pure energy when you need it most."
  },
  {
    icon: <Brain className="w-8 h-8 text-neon-purple" />,
    title: "Laser Focus",
    description: "Nootropic blend designed to lock you in and eliminate distractions."
  },
  {
    icon: <Battery className="w-8 h-8 text-emerald-400" />,
    title: "Zero Crash",
    description: "Sustained release formula means you come down smooth, no jitters."
  },
  {
    icon: <Flame className="w-8 h-8 text-orange-500" />,
    title: "Sugar Free",
    description: "All the power, none of the guilt. Sweetened naturally."
  }
];

export default function USP() {
  return (
    <section className="py-24 bg-deep-black relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-neon-red/20 blur-3xl rounded-full" />
            <img 
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop" 
              alt="Workout energy" 
              className="relative rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 bg-black border border-neon-red p-6 rounded-xl box-shadow-neon"
            >
              <p className="font-display text-4xl text-neon-red leading-none">300mg</p>
              <p className="text-sm font-bold uppercase tracking-wider text-gray-400 mt-1">Caffeine</p>
            </motion.div>
          </motion.div>

          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl md:text-6xl uppercase tracking-tight mb-12"
            >
              Why Drink <span className="text-neon-purple">Surge?</span>
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-dark-gray/50 p-6 rounded-xl border border-white/5 hover:border-white/20 transition-colors"
                >
                  <div className="mb-4 bg-black w-14 h-14 rounded-lg flex items-center justify-center border border-white/5">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 uppercase tracking-wide">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
