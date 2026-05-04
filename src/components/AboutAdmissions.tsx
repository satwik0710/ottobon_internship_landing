import { motion } from 'motion/react';
import { Shield, Target } from 'lucide-react';

export default function AboutAdmissions() {
  return (
    <section className="bg-brand-black py-24 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/4 w-[40rem] h-[40rem] bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 relative z-10">
        
        {/* Top Grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-16">
          
          {/* Left Column: Brand Identity */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-brand-gold" />
              <p className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-xs">
                WOMAN-OWNED & RUN
              </p>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-ivory mb-8 leading-tight">
              A Legacy of <span className="text-brand-gold italic">Empowerment</span>
            </h2>
            
            <div className="space-y-6 text-brand-muted/90 font-sans text-lg leading-relaxed">
              <p>
                We are a pioneering, <span className="text-brand-gold font-bold">woman-led organization</span> dedicated to reshaping the future of technology and design. 
              </p>
              <p>
                Our mission is to cultivate and <span className="text-brand-gold font-bold">empower Gen Z talent</span>, equipping them with the cutting-edge skills, mentorship, and critical thinking necessary to lead tomorrow's industries. We believe that diverse perspectives drive the most profound innovations.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Admissions Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Glow behind card */}
            <div className="absolute inset-0 bg-brand-gold/10 blur-[50px] rounded-[2rem] pointer-events-none" />
            
            <div className="relative bg-[#0A0A0A] border border-white/5 rounded-3xl p-10 md:p-14 overflow-hidden">
              {/* Gold top accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent opacity-50" />
              
              <h3 className="text-3xl font-serif text-brand-ivory mb-10">
                Eligibility & Admissions
              </h3>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-full border border-white/10 bg-brand-black flex items-center justify-center flex-shrink-0 group-hover:border-brand-gold/40 transition-colors">
                    <Shield className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="text-brand-ivory font-bold mb-2 uppercase tracking-wide text-sm">Mandatory Assessment</h4>
                    <p className="text-brand-muted text-sm leading-relaxed">
                      All candidates must pass our rigorous technical and cognitive assessment to ensure readiness for the demanding curriculum.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-full border border-white/10 bg-brand-black flex items-center justify-center flex-shrink-0 group-hover:border-brand-gold/40 transition-colors">
                    <Target className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="text-brand-ivory font-bold mb-2 uppercase tracking-wide text-sm">Outcome Focused</h4>
                    <p className="text-brand-muted text-sm leading-relaxed">
                      Admissions are highly selective, prioritizing individuals with a demonstrated passion and capacity for immediate industry impact.
                    </p>
                  </div>
                </div>
              </div>
              
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSegYjVEVVr9rvOVl03OlXVZ--zo8ZzuTy3ZQnvwX5yTqPjU3A/viewform?usp=publish-editor"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full py-4 px-8 border border-brand-gold text-brand-gold font-sans font-bold uppercase tracking-widest text-xs hover:bg-brand-gold hover:text-brand-black transition-all duration-300"
              >
                Begin Application
              </a>
            </div>
          </motion.div>
          
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-8 lg:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden group hover:border-brand-gold/20 transition-colors duration-500"
        >
          {/* Subtle gold line accent on the banner */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-gold/40 group-hover:bg-brand-gold transition-colors duration-500" />
          
          <div>
            <p className="text-brand-gold font-sans font-bold tracking-[0.2em] uppercase text-[10px] mb-2">
              PLACEMENT SECURITY
            </p>
            <h4 className="text-2xl md:text-3xl font-serif text-brand-ivory">
              Full Refund Policy
            </h4>
          </div>
          
          <div className="text-right">
            <p className="text-4xl md:text-5xl font-sans font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200 tracking-tighter">
              100%
            </p>
            <p className="text-brand-ivory font-bold uppercase tracking-[0.2em] text-xs mt-1">
              RISK PROTECTED
            </p>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
