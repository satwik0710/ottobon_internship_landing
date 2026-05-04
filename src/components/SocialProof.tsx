import { motion } from 'motion/react';

const companies = [
  { name: "Capgemini", logo: "/logos/capgemini2.png" },
  { name: "Movate Technologies", logo: "/logos/movate2.png" },
  { name: "Accenture", logo: "/logos/accenture.png" },
  { name: "TCS", logo: "/logos/tcs2.png" },
  { name: "Cognizant", logo: "/logos/cognizant2.png" }
];
const testimonials = [
  {
    name: "Sandeep Varma",
    college: "VNR VJIET",
    quote: "Ottobon didn't just teach me coding; they taught me how to work in a high-stakes professional environment. I entered my first interview with real projects to talk about.",
  },
  {
    name: "Anjali Devi",
    college: "SRKR Engineering College",
    quote: "The mentorship at Ottobon is unmatched. Working alongside senior professionals on live deliverables gave me the confidence that no classroom ever could.",
  },
];

export default function SocialProof() {
  return (
    <section className="bg-[#0D0D0D] py-20 flex flex-col justify-center">
      <div className="max-w-[1400px] mx-auto w-full">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-xs mb-4 text-center"
        >
          OTTOBON ALUMNI
        </motion.p>
        <h2 className="display-title text-brand-ivory text-center mb-20">
          Our graduates are already <br />
          <span className="text-brand-gold italic">building careers</span> at top companies
        </h2>

        {/* Logos */}
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 mb-32">
          {companies.map((company, i) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 0.8, y: 0 }}
              whileHover={{ opacity: 1, scale: 1.1 }}
              transition={{ delay: i * 0.1 }}
              className="transition-all duration-500 flex items-center justify-center p-6 border border-white/20 rounded-xl bg-gray-50 shadow-lg h-24 min-w-[200px]"
            >
              <img 
                src={company.logo} 
                alt={company.name} 
                className={`w-auto object-contain ${company.name === 'Movate Technologies' ? 'max-h-16' : 'max-h-10'}`} 
              />
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-10 bg-brand-black/40 backdrop-blur-md border border-white/5 rounded-2xl relative overflow-hidden group hover:border-brand-gold/20 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-3xl rounded-full" />
              <p className="text-brand-ivory italic text-xl mb-8 leading-relaxed relative z-10">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-brand-gold/20 border border-brand-gold/30 flex items-center justify-center text-brand-gold font-serif text-xl">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="text-brand-ivory font-bold">{t.name}</h4>
                  <p className="text-brand-gold text-xs uppercase tracking-widest font-medium">
                    {t.college}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
