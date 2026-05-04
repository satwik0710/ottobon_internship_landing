import { motion } from 'motion/react';

export default function FinalCTA() {
  return (
    <section className="relative min-h-[80vh] bg-brand-black flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Atmosphere */}
      <div className="absolute inset-0 gold-glow opacity-30" />

      {/* Decorative pulse circles */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            animate={{
              scale: [1, 2, 3],
              opacity: [0.1, 0.05, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear",
            }}
            className="absolute w-[400px] aspect-square border border-brand-gold rounded-full"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl">
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl italic text-brand-ivory mb-8">
          Ready to get the edge?
        </h2>
        <p className="text-brand-muted text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed">
          Join students from top colleges across Andhra Pradesh and Telangana
          already preparing for placements the right way.
        </p>
        <a 
          href="https://docs.google.com/forms/d/e/1FAIpQLSegYjVEVVr9rvOVl03OlXVZ--zo8ZzuTy3ZQnvwX5yTqPjU3A/viewform?usp=publish-editor"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold text-lg px-12 py-5 uppercase tracking-[0.2em] font-bold inline-block"
        >
          Apply Now for Summer 2026
        </a>
      </div>
    </section>
  );
}
