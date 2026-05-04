import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

const painPoints = [
  {
    title: "No Real Experience",
    description: "\"Our education system continues to be based on rote learning... it does not develop the ability to think, to solve problems, or to apply knowledge to real-life situations.\" — Azim Premji (Founder Chairman, Wipro)",
  },
  {
    title: "Weak Communication",
    description: "\"The biggest problem with Indian graduates is that they are very good at following instructions, but very poor at communicating their own ideas. They are socially and communicatively disabled when it's time to lead a global team.\" — N.R. Narayana Murthy (Infosys)",
  },
  {
    title: "Placement Unpreparedness",
    description: "\"Placement readiness is not about what you know; it's about your 'Learning Quotient.' Can you pick up a completely new technology that didn't exist three months ago? Most graduates are 'static'—they know what was in the 2022 syllabus, but they aren't 'ready' for 2026.\" — Sridhar Vembu (Zoho)",
  },
];

export default function Problem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth out the scroll progress for a high-end feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 40,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-[#080808]">
      <div className="sticky top-0 h-screen w-full flex flex-col lg:flex-row items-center justify-center px-6 lg:px-24 gap-12 overflow-hidden">
        {/* Fixed Headline Part */}
        <div className="lg:w-1/2 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[0.9] tracking-tight text-white italic-ligatures uppercase"
          >
            A degree alone won't <br />
            <span className="text-brand-gold italic lowercase">get you placed</span> anymore.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-brand-muted max-w-sm text-lg md:text-xl leading-relaxed"
          >
            The gap between academic knowledge and industrial reality has never been wider. Ottobon bridge that void.
          </motion.p>
        </div>

        {/* Scrolling Cards Overlay Area */}
        <div className="lg:w-1/2 relative h-[600px] w-full flex flex-col items-center justify-center">
          {painPoints.map((point, i) => {
            // Divide the 1.0 progress into equal blocks
            const itemCount = painPoints.length;
            const start = i / itemCount;
            const end = (i + 1) / itemCount;

            // Entrance/Exit mapping
            const opacity = useTransform(
              smoothProgress, 
              [start - 0.1, start + 0.05, end - 0.15, end], 
              [0, 1, 1, 0]
            );

            const y = useTransform(
              smoothProgress, 
              [start - 0.1, start, end - 0.1, end], 
              [150, 0, 0, -150]
            );

            const scale = useTransform(
              smoothProgress, 
              [start - 0.1, start, end - 0.1, end], 
              [0.9, 1, 1, 0.95]
            );

            return (
              <motion.div
                key={i}
                style={{ 
                  opacity, 
                  y, 
                  scale,
                  zIndex: itemCount - i 
                }}
                className="absolute w-full max-w-lg p-10 bg-[#111111]/95 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-2xl"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-brand-gold font-mono text-sm tracking-widest font-bold">0{i + 1}</span>
                  <div className="h-[1px] w-8 bg-brand-gold/30" />
                  <span className="text-[10px] uppercase tracking-[0.3em] text-brand-muted font-bold">The Problem</span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-white mb-6 italic">{point.title}</h3>
                <p className="text-brand-muted text-lg leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Decorative vertical lines for secondary parallax */}
      <div className="absolute left-[30%] top-0 h-full w-[1px] bg-brand-gold/[0.03] pointer-events-none" />
      <div className="absolute right-[30%] top-0 h-full w-[1px] bg-brand-gold/[0.03] pointer-events-none" />

      {/* Decorative Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(45deg, #C6993F 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />
    </section>
  );
}
