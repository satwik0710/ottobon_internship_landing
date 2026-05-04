import { motion } from 'motion/react';
import { Calendar, Terminal, Briefcase, GraduationCap, ClipboardList, Search } from 'lucide-react';

const scheduleData = [
  {
    timeline: "Week 1",
    focus: "Integration",
    activities: "Onboarding and understanding the ecosystem.",
    icon: Search,
    color: "bg-blue-500/20 text-blue-400"
  },
  {
    timeline: "Weeks 2 - 4",
    focus: "Core Tasks",
    activities: "Initial task assignments in their chosen elective (e.g., DevOps or HR).",
    icon: Terminal,
    color: "bg-emerald-500/20 text-emerald-400"
  },
  {
    timeline: "Weeks 5 - 7",
    focus: "Advanced Work",
    activities: "Handling more complex, high-impact tasks. Taking \"ownership\" of a small business function.",
    icon: Briefcase,
    color: "bg-purple-500/20 text-purple-400"
  },
  {
    timeline: "Week 8",
    focus: "Review & Prep",
    activities: "Comprehensive project review and mapping their work to industry-standard interview questions.",
    icon: ClipboardList,
    color: "bg-amber-500/20 text-amber-400"
  },
  {
    timeline: "Week 9 (Final)",
    focus: "Exit & Roadmap",
    activities: "Final certification and a \"Career Roadmap\" for the next 12 months.",
    icon: GraduationCap,
    color: "bg-brand-gold/20 text-brand-gold"
  }
];

export default function Schedule() {
  return (
    <section className="py-24 bg-brand-black px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl px-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-[1px] w-8 bg-brand-gold" />
              <span className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-[10px]">
                The Timeline
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 italic-ligatures"
            >
              The 60-Day <span className="text-brand-gold">"Professional Deep-Dive"</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-brand-muted font-sans text-lg"
            >
              Best for: 2nd/3rd-year students or those wanting more hands-on experience.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 border-t border-white/5">
          {/* Table Header - Desktop Only */}
          <div className="hidden md:grid grid-cols-[1fr_1.5fr_3fr] gap-8 py-6 px-4 border-b border-white/10 opacity-40 uppercase tracking-[0.2em] text-[10px] font-bold text-white">
            <div>Timeline</div>
            <div>Focus</div>
            <div>Key Activities</div>
          </div>

          {/* Schedule Rows */}
          {scheduleData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group grid grid-cols-1 md:grid-cols-[1fr_1.5fr_3fr] gap-4 md:gap-8 py-8 md:py-12 px-4 border-b border-white/5 hover:bg-white/[0.02] transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${item.color}`}>
                  <item.icon size={18} />
                </div>
                <span className="text-white font-serif text-xl md:text-2xl font-bold italic-ligatures">
                  {item.timeline}
                </span>
              </div>
              
              <div className="flex items-center">
                <span className="text-brand-ivory font-sans font-bold tracking-wide text-lg md:text-xl">
                  {item.focus}
                </span>
              </div>
              
              <div className="flex items-center">
                <p className="text-brand-muted font-sans text-base leading-relaxed max-w-2xl">
                  {item.activities}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Insight */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 p-8 bg-brand-gold/5 border border-brand-gold/10 rounded-sm flex flex-col md:flex-row items-center gap-8 text-center md:text-left"
        >
          <div className="flex-1">
            <h4 className="text-white font-sans font-bold text-sm uppercase tracking-[0.2em] mb-2 text-brand-gold">Pro-Tip for Residents</h4>
            <p className="text-brand-muted text-sm leading-relaxed">
              This schedule simulates a real-world tech environment. Success requires 100% commitment to daily sprints and active participation in feedback loops.
            </p>
          </div>
          <div className="h-10 w-[1px] bg-white/10 hidden md:block" />
          <div className="flex flex-col items-center md:items-end">
            <span className="text-brand-gold font-serif text-3xl font-bold leading-none mb-1">94%</span>
            <span className="text-[10px] text-brand-muted uppercase tracking-widest font-bold">Placement Conversion</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
