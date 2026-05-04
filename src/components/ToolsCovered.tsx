import { motion } from 'motion/react';
import { BrainCircuit, MessageSquare, Layers, Code, Globe, Database, Sparkles, Cpu, Smile, Terminal, Zap, Laptop } from 'lucide-react';

const tools = [
  { name: 'CHATGPT', icon: <MessageSquare className="w-10 h-10 opacity-70 group-hover:opacity-100 transition-opacity" /> },
  { name: 'CODEX', icon: <Code className="w-10 h-10 opacity-70 group-hover:opacity-100 transition-opacity" /> },
  { name: 'META', icon: <Globe className="w-10 h-10 opacity-70 group-hover:opacity-100 transition-opacity" /> },
  { name: 'AWS', icon: <Database className="w-10 h-10 opacity-70 group-hover:opacity-100 transition-opacity" /> },
  { name: 'GOOGLE GEMINI', icon: <Sparkles className="w-10 h-10 opacity-70 group-hover:opacity-100 transition-opacity" /> },
  { name: 'HUGGING FACE', icon: <Smile className="w-10 h-10 opacity-70 group-hover:opacity-100 transition-opacity" /> },
  { name: 'CLAUDE CODE', icon: <Terminal className="w-10 h-10 opacity-70 group-hover:opacity-100 transition-opacity" /> },
  { name: 'NANO BANANA', icon: <Zap className="w-10 h-10 opacity-70 group-hover:opacity-100 transition-opacity" /> },
  { name: 'MICROSOFT COPILOT', icon: <Laptop className="w-10 h-10 opacity-70 group-hover:opacity-100 transition-opacity" /> },
];

const tags = [
  "NLP",
  "COMPUTER VISION",
  "GENERATIVE AI",
  "MLOPS",
  "VECTOR DBS",
  "LLM ORCHESTRATION"
];

export default function ToolsCovered() {
  return (
    <section className="bg-brand-black py-24 relative overflow-hidden">
      {/* Decorative vertical lines at 20% and 80% */}
      <div className="absolute inset-0 pointer-events-none flex">
        <div className="w-[20%] h-full border-r border-brand-gold/5" />
        <div className="w-[60%] h-full border-r border-brand-gold/5" />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-4"
          >
            <div className="w-8 h-[1px] bg-brand-gold" />
            <p className="text-brand-gold font-sans font-bold tracking-[0.3em] uppercase text-[10px]">
              ECOSYSTEM
            </p>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-brand-ivory"
          >
            Tools <span className="text-brand-gold italic">Covered</span>
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/[0.02] border border-white/5 rounded-3xl p-10 md:p-16 lg:p-24"
        >
          {/* Grid of Tools */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-16 gap-x-8">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex flex-col items-center justify-center gap-6 group cursor-pointer"
              >
                <div className="text-brand-ivory group-hover:text-brand-gold transition-colors duration-500">
                  {tool.icon}
                </div>
                <p className="text-[10px] font-sans font-bold tracking-widest text-brand-muted/60 group-hover:text-brand-ivory transition-colors text-center uppercase">
                  {tool.name}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent my-16" />

          {/* Tags */}
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
            {tags.map((tag, i) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-1 h-1 rounded-full bg-brand-gold/60" />
                <span className="text-[10px] font-sans font-bold tracking-widest text-brand-muted uppercase">
                  {tag}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
