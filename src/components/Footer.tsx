import { motion } from 'motion/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black pt-20 pb-8 px-6 md:px-12 lg:px-24 border-t border-brand-gold/20">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo.png" alt="Ottobon" className="w-16 h-16 object-contain" />
              <span className="font-serif text-xl font-bold tracking-widest text-brand-gold uppercase">
                Ottobon
              </span>
            </div>
            <p className="text-brand-muted leading-relaxed">
              Turning graduates into professionals. Our Professional Residency program fills the gap between education and industry.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-brand-ivory font-bold uppercase tracking-widest text-sm mb-8">Navigation</h4>
            <ul className="space-y-4">
              {[
                { name: 'Program', href: '#program' },
                { name: 'Tracks', href: '#tracks' },
                { name: 'Attendance', href: '#attendance' },
                { name: 'Schedule', href: '#schedule' },
                { name: 'Locations', href: '#locations' },
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-brand-muted hover:text-brand-gold transition-colors text-sm">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social / Contact */}
          <div>
            <h4 className="text-brand-ivory font-bold uppercase tracking-widest text-sm mb-8">Connect</h4>
            <ul className="space-y-4">
              {[
                { name: 'LinkedIn', href: 'https://www.linkedin.com/company/ottobon-prof-svc-ltd/' },
                { name: 'Instagram', href: 'https://www.instagram.com/ottobon.verse?igsh=a2NkdnA2enp3OGlq' },
                { name: 'YouTube', href: 'https://youtube.com/@ottobonacademy?si=XeC4BexyjhjOOyA0' },
              ].map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-brand-muted hover:text-brand-gold transition-colors text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>


        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-muted text-xs uppercase tracking-widest">
            © {currentYear} OTTOBON Professional Residency. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-brand-muted text-[10px] uppercase tracking-widest hover:text-brand-ivory transition-colors">Privacy Policy</a>
            <a href="#" className="text-brand-muted text-[10px] uppercase tracking-widest hover:text-brand-ivory transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
