import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { EtherealShadow } from './ui/etheral-shadow';

export default function Hero() {
  const { scrollY } = useScroll();
  const opacityBackground = useTransform(scrollY, [0, 500], [1, 0]);

  const headline = "Don't just graduate. Get hired.";
  const words = headline.split(" ");

  return (
    <section className="relative min-h-screen flex flex-col items-center overflow-hidden bg-brand-black px-6 lg:px-24 pt-48 pb-20">
      {/* Background Atmosphere */}
      <motion.div 
        style={{ opacity: opacityBackground }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <EtherealShadow
          color="rgba(198, 153, 63, 0.2)"
          animation={{ scale: 80, speed: 40 }}
          noise={{ opacity: 0.15, scale: 1.2 }}
          sizing="fill"
        />
        {/* Secondary subtle overlay overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-black/20 to-brand-black" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl text-center flex flex-col items-center">
        <h1 className="font-serif text-6xl md:text-8xl lg:text-[110px] font-bold leading-[0.9] text-white tracking-tighter italic-ligatures mb-12">
          {headline.split(".").map((sentence, i) => (
            <motion.span
              key={i}
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.5 + i * 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {sentence}{i === 0 ? "." : ""}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex items-center justify-center gap-10 mb-12"
        >
           <div className="flex flex-col items-center gap-2">
              <span className="text-brand-gold text-[10px] font-black uppercase tracking-widest opacity-60">Mode 01</span>
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-brand-gold animate-pulse shadow-[0_0_8px_rgba(198,153,63,0.8)]" />
                 <span className="text-white font-serif text-2xl font-bold italic tracking-tight">In-Person</span>
              </div>
           </div>
           
           <div className="h-10 w-[1px] bg-white/10" />
           
           <div className="flex flex-col items-center gap-2">
              <span className="text-brand-gold text-[10px] font-black uppercase tracking-widest opacity-60">Mode 02</span>
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-brand-gold/30" />
                 <span className="text-brand-ivory/90 font-serif text-2xl font-bold italic tracking-tight">Virtual</span>
              </div>
           </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.5 }}
          className="text-brand-muted font-sans text-lg md:text-xl max-w-2xl mb-12 leading-relaxed mx-auto"
        >
          Ottobon's Professional Residency turns students into junior employees —
          building the experience, skills, and confidence that top companies hire for.
        </motion.p>

        <div className="flex flex-col items-center gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLSegYjVEVVr9rvOVl03OlXVZ--zo8ZzuTy3ZQnvwX5yTqPjU3A/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-brand-gold text-brand-black font-bold text-xs tracking-[0.2em] rounded-sm uppercase hover:brightness-110 transition-all shadow-[0_10px_30px_rgba(198,153,63,0.3)] inline-block"
            >
              Apply Now
            </a>

          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-brand-gold/40 text-[10px] tracking-[0.2em] uppercase font-medium">
          Scroll to Explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="text-brand-gold/60" size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
