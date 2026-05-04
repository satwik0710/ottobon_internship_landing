import { motion } from 'motion/react';
import { Users, Globe, CheckCircle2, MapPin, Laptop } from 'lucide-react';

const modes = [
  {
    title: "In-Person",
    subtitle: "On-Campus Residency",
    description: "Immerse yourself in our high-performance campus environment, collaborating face-to-face with peers and mentors.",
    icon: <Users className="w-8 h-8 text-brand-gold" />,
    features: [
      "Dedicated personal workspace",
      "Face-to-face mentorship",
      "Network with local founders",
      "Campus events & socials"
    ],
    delay: 0.1,
    bg: "bg-white/[0.02]"
  },
  {
    title: "Virtual",
    subtitle: "Global Residency",
    description: "Experience the full intensity of the residency from anywhere in the world, powered by our custom digital workspace.",
    icon: <Globe className="w-8 h-8 text-brand-gold" />,
    features: [
      "Live-streamed masterclasses",
      "24/7 Digital Hub access",
      "Remote peer collaboration",
      "Global networking groups"
    ],
    delay: 0.2,
    bg: "bg-brand-gold/[0.03]"
  }
];

export default function AttendanceModes() {
  return (
    <section id="attendance" className="py-24 bg-brand-black px-6 lg:px-24 relative overflow-hidden">
      {/* Decorative vertical lines */}
      <div className="absolute left-1/2 top-0 h-full w-[1px] bg-white/[0.03] hidden lg:block" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gold/10 border border-brand-gold/20 rounded-full mb-6"
          >
            <CheckCircle2 size={12} className="text-brand-gold" />
            <span className="text-brand-gold font-sans font-bold tracking-widest uppercase text-[10px]">Flexible Options</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 italic-ligatures"
          >
            Modes of <span className="text-brand-gold italic">Attendance</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-muted font-sans text-lg max-w-2xl mx-auto"
          >
            Tailor your learning experience to your lifestyle without compromising on intensity or impact.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {modes.map((mode, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: mode.delay }}
              className={`p-10 lg:p-16 rounded-sm border border-white/5 relative group hover:border-brand-gold/20 transition-all duration-700 ${mode.bg}`}
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-100 group-hover:text-brand-gold transition-all duration-700">
                {i === 0 ? <MapPin size={40} /> : <Laptop size={40} />}
              </div>

              <div className="mb-10">
                <div className="w-16 h-16 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center mb-8">
                  {mode.icon}
                </div>
                <span className="text-brand-gold font-sans font-bold tracking-widest uppercase text-xs mb-3 block">
                  {mode.subtitle}
                </span>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6 italic-ligatures">
                  {mode.title}
                </h3>
                <p className="text-brand-muted text-lg leading-relaxed mb-10 max-w-md">
                  {mode.description}
                </p>
              </div>

              <ul className="space-y-4">
                {mode.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-white/80 font-sans group-hover:text-white transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold/40" />
                    <span className="text-base tracking-wide">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
