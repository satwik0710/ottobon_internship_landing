import { motion } from 'motion/react';

const mentors = [
  {
    name: 'Arjun Mehta',
    position: 'PRINCIPAL SOLUTIONS ARCHITECT',
    organization: 'MICROSOFT',
    imageURL: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80',
  },
  {
    name: 'Sarah Jenkins',
    position: 'SENIOR UX DESIGN MANAGER',
    organization: 'META',
    imageURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80',
  },
  {
    name: 'Priya Sharma',
    position: 'STAFF DATA SCIENTIST',
    organization: 'NETFLIX',
    imageURL: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80',
  },
  {
    name: 'David Chen',
    position: 'DIRECTOR OF ENGINEERING',
    organization: 'STRIPE',
    imageURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
  },
];

export default function Mentors() {
  return (
    <section className="bg-brand-black py-24 relative overflow-hidden">
      {/* Decorative vertical grid lines */}
      <div className="absolute inset-0 pointer-events-none flex justify-evenly">
        <div className="w-[1px] h-full bg-brand-gold/5" />
        <div className="w-[1px] h-full bg-brand-gold/5" />
        <div className="w-[1px] h-full bg-brand-gold/5" />
        <div className="w-[1px] h-full bg-brand-gold/5" />
        <div className="w-[1px] h-full bg-brand-gold/5" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-24 relative z-10">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-xs mb-6"
          >
            INDUSTRY EXPERTS
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif text-brand-ivory mb-6"
          >
            Meet our <span className="text-brand-gold italic">Mentors</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-muted font-sans text-lg max-w-2xl mx-auto"
          >
            Learn directly from the world's most accomplished professionals working at the frontier of technology and design.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {mentors.map((mentor, i) => (
            <motion.div
              key={mentor.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: i * 0.1,
                y: { type: "spring", stiffness: 300, damping: 20 }
              }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="w-full aspect-[4/5] mb-6 overflow-hidden border border-white/5 bg-brand-black relative">
                <motion.img
                  src={mentor.imageURL}
                  alt={mentor.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-brand-ivory font-serif text-2xl mb-2">{mentor.name}</h3>
              <p className="text-brand-gold font-sans font-bold text-[10px] uppercase tracking-widest mb-4">
                {mentor.position}
              </p>
              <div className="w-8 h-[1px] bg-brand-gold/30 mb-4" />
              <p className="text-brand-muted font-sans text-xs uppercase tracking-widest">
                {mentor.organization}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
