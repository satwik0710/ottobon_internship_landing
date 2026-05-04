import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { useCountUp } from '@/src/hooks/useCountUp';
import { cn } from '@/src/lib/utils';

const stats = [
  { label: 'Days Residency', value: 60, suffix: '45–' },
  { label: 'Cities + Online', value: 3, suffix: '' },
  { label: 'Tracks Available', value: 3, suffix: '' },
  { label: 'Top Company Placements', value: 100, suffix: '+', isTitle: true },
];

export default function StatBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <div
      ref={containerRef}
      className="relative z-40 w-full bg-[#0D0D0D] border-y border-white/5 py-16 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 grid grid-cols-2 lg:grid-cols-4 gap-y-12">
        {stats.map((stat, i) => (
          <StatItem key={i} stat={stat} isInView={isInView} index={i} />
        ))}
      </div>
    </div>
  );
}

function StatItem({ stat, isInView, index }: { stat: any; isInView: boolean; index: number; [key: string]: any }) {
  const count = useCountUp(stat.value, 2000, isInView);

  return (
    <div className={cn(
      "flex flex-col items-start justify-center px-8",
      index < 3 ? "lg:border-r border-brand-gold/20" : ""
    )}>
      <div className="flex items-baseline gap-1">
        <span className="text-brand-gold font-serif text-4xl lg:text-5xl font-bold">
          {stat.suffix}
          {count}
          {stat.isTitle ? '' : ''}
        </span>
      </div>
      <span className="text-brand-muted uppercase text-[10px] tracking-[0.2em] mt-2 font-medium">
        {stat.label}
      </span>
    </div>
  );
}
