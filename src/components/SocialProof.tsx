import { motion } from "motion/react";

const socialPosts = [
  { img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop", handle: "@fit_hustle" },
  { img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop", handle: "@pro_gamer_x" },
  { img: "https://images.unsplash.com/photo-1570824104453-508955ab713e?q=80&w=600&auto=format&fit=crop", handle: "@nightlife_king" },
  { img: "https://images.unsplash.com/photo-1554244933-d876deb6b2ff?q=80&w=600&auto=format&fit=crop", handle: "@creative_flow" },
];

export default function SocialProof() {
  return (
    <section className="py-24 bg-dark-gray overflow-hidden">
      <div className="container mx-auto px-4 mb-12 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-5xl md:text-6xl uppercase tracking-tight"
        >
          Join The <span className="text-neon-red">Surge</span>
        </motion.h2>
        <p className="text-gray-400 mt-4 text-lg">Tag #SurgeEnergy to be featured.</p>
      </div>

      {/* Auto-scrolling marquee effect */}
      <div className="relative w-full flex overflow-x-hidden">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-dark-gray to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-dark-gray to-transparent z-10" />
        
        <motion.div 
          className="flex gap-6 px-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        >
          {/* Double the array for seamless loop */}
          {[...socialPosts, ...socialPosts].map((post, i) => (
            <div key={i} className="relative w-64 h-80 flex-shrink-0 group rounded-xl overflow-hidden">
              <img 
                src={post.img} 
                alt="Social proof" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-bold text-white">{post.handle}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
