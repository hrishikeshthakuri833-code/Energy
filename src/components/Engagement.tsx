import { motion } from "motion/react";

const modes = [
  {
    id: "gamer",
    title: "The Gamer",
    description: "Reaction times matter. Stay locked in for the late-night grind.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop",
    color: "neon-purple"
  },
  {
    id: "athlete",
    title: "The Athlete",
    description: "Push past failure. Explosive energy for your toughest workouts.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
    color: "neon-red"
  },
  {
    id: "hustler",
    title: "The Hustler",
    description: "Deadlines don't wait. Sustained focus to build your empire.",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1000&auto=format&fit=crop",
    color: "emerald-400"
  }
];

import { useState } from "react";

export default function Engagement() {
  const [activeMode, setActiveMode] = useState(modes[0]);

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Dynamic Background based on active mode */}
      <div className="absolute inset-0 z-0 transition-opacity duration-1000">
        <img 
          src={activeMode.image} 
          alt={activeMode.title} 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent`} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-7xl uppercase tracking-tight mb-4"
          >
            Choose Your <span className={`text-${activeMode.color} transition-colors duration-500`}>Mode</span>
          </motion.h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto">
          {/* Selectors */}
          <div className="flex flex-row md:flex-col gap-4 md:w-1/3 overflow-x-auto pb-4 md:pb-0 hide-scrollbar">
            {modes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setActiveMode(mode)}
                className={`text-left px-6 py-4 rounded-xl border-2 transition-all duration-300 min-w-[200px] md:min-w-0 ${
                  activeMode.id === mode.id 
                    ? `border-${mode.color} bg-${mode.color}/10` 
                    : "border-white/10 hover:border-white/30 bg-dark-gray/50"
                }`}
              >
                <h3 className="font-display text-2xl uppercase tracking-wide mb-1">{mode.title}</h3>
              </button>
            ))}
          </div>

          {/* Content Display */}
          <motion.div 
            key={activeMode.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="md:w-2/3 bg-dark-gray/80 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-12 flex flex-col justify-center"
          >
            <h3 className={`font-display text-4xl md:text-5xl uppercase mb-6 text-${activeMode.color}`}>
              {activeMode.title}
            </h3>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              {activeMode.description}
            </p>
            
            <div className="mt-auto">
              <button className={`px-8 py-4 bg-${activeMode.color} text-white font-bold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity w-max`}>
                Get The Fuel
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
