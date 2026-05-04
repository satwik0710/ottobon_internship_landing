import { motion, useScroll, useTransform } from 'motion/react';
import { Layers, Database, Sparkles, TrendingUp, Users, Briefcase } from 'lucide-react';

const technicalTracks = [
  {
    icon: <Layers size={24} />,
    title: "Full Stack Development",
    desc: "Modern web architecture with high-scalability backend systems.",
  },
  {
    icon: <Sparkles size={24} />,
    title: "AI APP DEVELOPER",
    desc: "Leveraging LLMs and generative agents in production environments.",
  },
  {
    icon: <Database size={24} />,
    title: "DevOps & Cloud",
    desc: "Streamlining infrastructure, CI/CD, and serverless architectures.",
  },
  {
    icon: <Database size={24} />,
    title: "Data Analyst",
    desc: "Turn Raw numbers into Business decisions",
  },
];

const nonTechnicalTracks = [
  {
    icon: <TrendingUp size={24} />,
    title: "Marketing & Digital Growth",
    desc: "Data-driven growth strategies, performance marketing, and brand scaling.",
  },
  {
    icon: <Users size={24} />,
    title: "HR & Management",
    desc: "Organizational leadership, talent acquisition, and people operations.",
  },
  {
    icon: <Briefcase size={24} />,
    title: "Operations & Administration",
    desc: "Optimizing business processes, supply chain, and organizational efficiency.",
  },
];

export default function Tracks() {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [2000, 4000], [0, -200]);

  return (
    <section className="relative min-h-screen bg-[#0D0D0D] section-padding flex flex-col items-center justify-center overflow-hidden py-32">
      {/* Parallax Background Text */}
      <motion.div
        style={{ y: yText }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <span className="text-white/[0.02] text-[20vw] font-bold uppercase select-none tracking-tighter">
          Curriculum
        </span>
      </motion.div>

      <div className="relative z-10 w-full max-w-[1400px]">
        <div className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-xs mb-4"
          >
            PROGRAM TRACKS
          </motion.p>
          <h2 className="display-title text-brand-ivory">
            Choose your path <br />
            into the industry
          </h2>
        </div>

        {/* Technical Tracks */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-[1px] w-12 bg-brand-gold/40" />
            <h3 className="text-brand-gold font-sans font-bold tracking-[0.2em] uppercase text-sm">
              Technical Electives
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technicalTracks.map((track, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="p-8 bg-brand-black border border-white/5 hover:border-brand-gold/30 transition-all duration-500 rounded-lg group h-full flex flex-col"
              >
                <div className="text-brand-gold mb-6 group-hover:glow-sm">
                  {track.icon}
                </div>
                <h3 className="font-serif text-xl text-brand-ivory mb-3">
                  {track.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed flex-grow">
                  {track.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Non-Technical Tracks */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="h-[1px] w-12 bg-white/20" />
            <h3 className="text-white/60 font-sans font-bold tracking-[0.2em] uppercase text-sm">
              Non-Technical Electives
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {nonTechnicalTracks.map((track, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i + 4) * 0.1 }}
                whileHover={{ y: -10 }}
                className="p-8 bg-brand-black border border-white/5 hover:border-brand-gold/30 transition-all duration-500 rounded-lg group h-full flex flex-col"
              >
                <div className="text-brand-gold mb-6 group-hover:glow-sm">
                  {track.icon}
                </div>
                <h3 className="font-serif text-xl text-brand-ivory mb-3">
                  {track.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed flex-grow">
                  {track.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
