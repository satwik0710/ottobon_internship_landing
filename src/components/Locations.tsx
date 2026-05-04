import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

const locations = [
  { name: "Hyderabad", info: "Corporate HQ & Primary Hub" },
  { name: "Vizag", info: "Coastal Regional Center" },
  { name: "Anantapur", info: "Emerging Tech Zone" },
  { name: "Online", info: "Borderless Digital Residency" },
];

export default function Locations() {
  return (
    <section className="bg-brand-teal py-20 px-6 overflow-hidden">
      <div className="max-w-[1400px] mx-auto w-full text-center">
        <h2 className="display-title text-brand-ivory mb-16 italic">
          Find us where you are
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group cursor-pointer"
            >
              <div className="flex items-center gap-4 px-10 py-6 bg-brand-black border border-white/5 rounded-full hover:bg-brand-gold transition-all duration-500 overflow-hidden relative">
                <MapPin size={24} className="text-brand-gold group-hover:text-black transition-colors" />
                <div className="text-left">
                  <h4 className="text-brand-ivory font-bold text-xl group-hover:text-black transition-colors">
                    {loc.name}
                  </h4>
                  <p className="text-brand-muted text-xs uppercase tracking-widest group-hover:text-black/60 transition-colors">
                    {loc.info}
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
