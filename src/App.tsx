/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatBar from './components/StatBar';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Skills from './components/Skills';
import Tracks from './components/Tracks';
import ToolsCovered from './components/ToolsCovered';
import Schedule from './components/Schedule';
import AttendanceModes from './components/AttendanceModes';
import SocialProof from './components/SocialProof';
import Pricing from './components/Pricing';
import Locations from './components/Locations';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import Mentors from './components/Mentors';
import AboutAdmissions from './components/AboutAdmissions';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative bg-brand-black min-h-screen selection:bg-brand-gold/30">
      {/* Global Grain Overlay */}
      <div className="grain-overlay" />

      {/* Atmospheric Radial Glow - Theme Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 40%, rgba(198, 153, 63, 0.12) 0%, rgba(8, 8, 8, 0) 70%)' }} />

      {/* Right-side Scroll Progress Indicator */}
      <div className="fixed right-0 top-0 w-1 h-full bg-white/5 z-[100]">
        <motion.div 
          className="w-full bg-brand-gold shadow-[0_0_15px_rgba(198,153,63,0.6)]"
          style={{ height: useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '100%']), { stiffness: 100, damping: 30 }) }}
        />
      </div>

      {/* Vertical Branding Rail */}
      <div className="fixed left-6 lg:left-12 top-1/2 -translate-y-1/2 h-64 hidden xl:flex flex-col items-center gap-6 z-40 pointer-events-none">
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-brand-gold/20 to-transparent"></div>
        <span className="vertical-rl text-[10px] tracking-[0.5em] uppercase text-brand-muted/40 rotate-180 select-none">
          EST. MMXXV
        </span>
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-brand-gold/20 to-transparent"></div>
      </div>

      {/* Decorative Floating Elements */}
      <div className="fixed top-1/2 right-1/4 w-[500px] h-[500px] border border-brand-gold/5 rounded-full z-0 pointer-events-none animate-pulse"></div>
      <div className="fixed top-[45%] right-[22%] w-[300px] h-[300px] border border-brand-gold/10 rounded-full z-0 pointer-events-none"></div>

      <Navbar />
      
      <main>
        <div id="home"><Hero /></div>
        <StatBar />
        <div id="program"><Problem /></div>
        <Solution />
        <Skills />
        <div id="tracks"><Tracks /></div>
        <div id="tools"><ToolsCovered /></div>
        <div id="schedule"><Schedule /></div>
        <AttendanceModes />
        <div id="alumni"><SocialProof /></div>
        <div id="mentors"><Mentors /></div>
        <div id="admissions"><AboutAdmissions /></div>
        <Pricing />
        <div id="locations"><Locations /></div>
        <div id="apply"><FinalCTA /></div>
      </main>

      <Footer />
    </div>
  );
}
