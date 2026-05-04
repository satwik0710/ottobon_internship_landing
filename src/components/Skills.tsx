import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Code, Cpu, MessageSquare, BrainCircuit, Terminal, Briefcase, ArrowLeft, ArrowRight } from 'lucide-react';

const skills = [
  {
    icon: <Briefcase size={32} />,
    title: "Professional Experience",
    desc: "Work as a junior employee on real deliverables and complex workflows.",
  },
  {
    icon: <Terminal size={32} />,
    title: "Technical Skills",
    desc: "Hands-on Full Stack, AI Integrated Development, or DevOps rigorous training.",
  },
  {
    icon: <Cpu size={32} />,
    title: "AI Tool Mastery",
    desc: "Learn how professionals use AI to work 10x faster and more efficiently.",
  },
  {
    icon: <MessageSquare size={32} />,
    title: "Soft Skills",
    desc: "Expert-led coaching on communication, teamwork, and professional confidence.",
  },
  {
    icon: <BrainCircuit size={32} />,
    title: "Aptitude & Learnability",
    desc: "Problem-solving and adaptability exercises under actual project pressure.",
  },
  {
    icon: <Code size={32} />,
    title: "Interview Prep",
    desc: "Mock interviews, portfolio reviews, and targeted placement strategy sessions.",
  },
];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Adding spring smoothing for deliberate, heavy scroll feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 30,
    restDelta: 0.001
  });

  // Calculate based on the total width of cards relative to viewport
  // 6 cards * 360px + 5 gaps * 32px + 2 paddings * 96px = ~2512px
  // We need a more robust way: usevw to ensure the last card is visible
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-65%"]);

  const scroll = (direction: 'next' | 'prev') => {
    const scrollAmount = window.innerHeight * 0.4;
    window.scrollBy({
      top: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-brand-black">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden pt-20">
        <div className="px-6 md:px-12 lg:px-24 mb-16 flex items-end justify-between">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="display-title text-brand-ivory"
          >
            Six dimensions of <br />
            <span className="text-brand-gold italic">career readiness</span>
          </motion.h2>

          <div className="flex gap-4 mb-4">
            <button
              onClick={() => scroll('prev')}
              className="w-12 h-12 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all"
              aria-label="Previous"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              onClick={() => scroll('next')}
              className="w-12 h-12 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all"
              aria-label="Next"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-12 lg:px-24 w-max">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-[280px] md:w-[360px] aspect-[4/5] bg-[#0D0D0D] border-t-2 border-brand-gold p-8 flex flex-col justify-between group hover:bg-brand-teal transition-colors duration-500 pr-12 last:mr-24"
            >
              <div className="text-brand-gold mb-6 group-hover:scale-110 transition-transform duration-500 origin-left">
                {skill.icon}
              </div>
              <div>
                <h3 className="font-serif text-2xl text-brand-ivory mb-4">
                  {skill.title}
                </h3>
                <p className="text-brand-muted text-base leading-relaxed">
                  {skill.desc}
                </p>
              </div>
              <div className="pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-brand-gold text-xs uppercase tracking-widest font-bold">
                  Dimension 0{i + 1}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
