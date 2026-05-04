import { motion } from 'motion/react';
import { Award, CheckCircle2 } from 'lucide-react';

export default function Pricing() {
  return (
    <section className="relative py-20 bg-[#080808] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-brand-gold" />
              <span className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-[10px]">Investment</span>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl text-white mb-8 italic-ligatures uppercase leading-tight">
              An Investment in <br />
              <span className="text-brand-gold italic lowercase">Your Future</span>
            </h2>
            <p className="text-brand-muted text-lg md:text-xl leading-relaxed mb-10">
              Our program is designed to deliver a 10x ROI on your first year's salary.
              We keep our cohorts small to ensure elite mentorship and guaranteed outcomes.
            </p>
            
            <div className="space-y-6">
              {[
                "All-inclusive 60-day residential access",
                "Personalized 1-on-1 career mentorship",
                "Advanced AI & Full Stack curriculum",
                "Guaranteed interview opportunities"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle2 className="text-brand-gold" size={20} />
                  <span className="text-brand-ivory/80 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-brand-gold/5 blur-3xl rounded-full" />
            <div className="relative bg-[#111111] border border-white/10 p-12 lg:p-16 rounded-2xl shadow-2xl overflow-hidden">
              {/* Decorative Gold Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 blur-2xl -mr-16 -mt-16" />
              
              <div className="text-center mb-10">
                <span className="text-brand-muted uppercase tracking-[0.2em] text-xs font-bold mb-4 block">Total Tuition</span>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-brand-gold text-4xl font-serif">₹</span>
                  <span className="text-white text-7xl md:text-8xl font-serif font-bold tracking-tighter">20,000</span>
                </div>
                <div className="h-[1px] w-24 bg-brand-gold/30 mx-auto mt-8 mb-8" />
              </div>

              <div className="bg-brand-gold/10 border border-brand-gold/20 rounded-xl p-8 text-center relative group">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-black text-[10px] uppercase tracking-widest font-black px-4 py-1 rounded">
                  Open for Merit
                </div>
                <Award className="text-brand-gold mx-auto mb-4" size={32} />
                <h3 className="text-brand-ivory font-bold text-xl mb-2">Merit Scholarships</h3>
                <p className="text-brand-muted text-sm mb-4">
                  Up to <span className="text-brand-gold font-bold">50% Scholarship</span> available for top performers & early applicants.
                </p>
                <div className="text-brand-gold font-serif text-3xl font-bold italic">
                  Save up to ₹10,000
                </div>
              </div>

              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSegYjVEVVr9rvOVl03OlXVZ--zo8ZzuTy3ZQnvwX5yTqPjU3A/viewform?usp=publish-editor"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full mt-10 py-5 bg-white text-brand-black uppercase tracking-[0.3em] font-black text-xs rounded hover:bg-brand-gold transition-colors"
              >
                Check Eligibility
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
