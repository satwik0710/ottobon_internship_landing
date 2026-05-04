import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const navLinks = [
  { name: 'Program', href: '#program' },
  { name: 'Tracks', href: '#tracks' },
  { name: 'Schedule', href: '#schedule' },
  { name: 'Alumni', href: '#alumni' },
  { name: 'Mentors', href: '#mentors' },
  { name: 'Admissions', href: '#admissions' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Background change logic
      setIsScrolled(currentScrollY > 50);
      
      // Hide/Show logic
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Scrolling down - hide
      } else {
        setIsVisible(true); // Scrolling up - show
      }
      
      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={cn(
          'fixed top-0 left-0 w-full z-50 transition-colors duration-500 py-8 px-6 lg:px-16 flex items-center justify-between',
          isScrolled ? 'bg-brand-black/80 backdrop-blur-md py-6 border-b border-white/5' : 'bg-transparent'
        )}
      >
        <a href="#home" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src="/logo.png" alt="Ottobon" className="w-16 h-16 object-contain" />
          <span className="font-serif text-2xl font-bold tracking-[0.2em] text-white uppercase">
            Ottobon
          </span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-medium tracking-widest text-brand-muted uppercase hover:text-brand-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLSegYjVEVVr9rvOVl03OlXVZ--zo8ZzuTy3ZQnvwX5yTqPjU3A/viewform?usp=publish-editor" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-6 py-3 bg-brand-gold text-brand-black font-bold text-[10px] tracking-widest rounded-sm hover:brightness-110 transition-all shadow-[0_4px_20px_rgba(198,153,63,0.2)] uppercase"
          >
            Apply Now
          </a>
        </div>

        <button
          className="md:hidden text-brand-ivory"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-brand-black flex flex-col items-center justify-center gap-8"
          >
            <button
              className="absolute top-6 right-6 text-brand-ivory"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>

            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-serif text-4xl text-brand-ivory hover:text-brand-gold transition-colors"
              >
                {link.name}
              </motion.a>
            ))}

            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSegYjVEVVr9rvOVl03OlXVZ--zo8ZzuTy3ZQnvwX5yTqPjU3A/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-10 py-5 bg-brand-gold text-brand-black font-bold text-xs tracking-[0.2em] rounded-sm uppercase hover:brightness-110 transition-all shadow-[0_10px_30px_rgba(198,153,63,0.3)] text-center w-64"
            >
              Apply Now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
