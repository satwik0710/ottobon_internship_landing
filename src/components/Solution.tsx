import { motion } from 'motion/react';

const philosophy = [
  {
    num: "01",
    title: "Professional Residency",
    content: "You're onboarded as a junior employee into real functional teams — not a classroom observer. You carry the same responsibilities as a new hire.",
  },
  {
    num: "02",
    title: "Live Project Immersion",
    content: "Every task you handle has actual business impact. Real deadlines. Real accountability. Re-engineering real-world solutions under mentorship.",
  },
  {
    num: "03",
    title: "Placement-Centric Focus",
    content: "Every aspect of the residency is designed to make you interview-ready and offer-worthy. From portfolio building to mock board reviews.",
  },
];

export default function Solution() {
  const headline = "This isn't training. It's your first real job.";

  return (
    <section className="bg-brand-teal section-padding flex flex-col items-center justify-center min-h-screen">
      <div className="max-w-[1400px] w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-xs mb-12 text-center"
        >
          THE OTTOBON DIFFERENCE
        </motion.p>

        <h2 className="display-title text-brand-ivory text-center mb-20 max-w-4xl mx-auto">
          {headline.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
            >
              {char}
            </motion.span>
          ))}
        </h2>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-24">
          {philosophy.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.2 }}
              className="flex flex-col group"
            >
              <span className="font-serif text-5xl text-brand-gold/30 group-hover:text-brand-gold transition-colors duration-500 mb-6">
                {item.num}
              </span>
              <h3 className="font-serif text-3xl text-brand-ivory mb-6 italic">
                {item.title}
              </h3>
              <p className="text-brand-muted text-lg leading-relaxed">
                {item.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
