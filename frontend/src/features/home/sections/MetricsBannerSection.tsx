import { useEffect, useRef, useState } from 'react';
import { Check, Star, Users } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/companyInfo';
import { prefersReducedMotion } from '@/lib/gsap';

const STAT_ICONS = [Check, Users, Star];

function AnimatedStatValue({ target, active }: { target: string; active: boolean }) {
  const numeric = Number.parseInt(target.replaceAll(/[^0-9]/g, ''), 10) || 0;
  const suffix = target.replaceAll(/[0-9,]/g, '');
  const [display, setDisplay] = useState(() => (prefersReducedMotion() ? numeric : 0));

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      setDisplay(numeric);
      return;
    }

    let rafId = 0;
    const duration = 1400;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(numeric * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, numeric]);

  return (
    <>
      {display.toLocaleString()}
      {suffix}
    </>
  );
}

export function MetricsBannerSection() {
  const statsRef = useRef<HTMLElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStatsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={statsRef}
      className="relative overflow-hidden border-y border-ivory/20 py-16 text-ivory"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-105 bg-cover bg-center blur-[3px]"
        style={{ backgroundImage: "url('/assets/interiors/wood-grain-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy-950/45 via-navy-950/30 to-navy-950/50 backdrop-blur-[2px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal-right className="grid gap-10 text-center sm:grid-cols-3">
          {COMPANY_INFO.stats.map((stat, idx) => {
            const StatIcon = STAT_ICONS[idx] ?? Star;
            return (
              <div key={stat.label} className="flex flex-col items-center space-y-2.5">
                <StatIcon className="h-8 w-8 text-ivory" strokeWidth={2} />
                <p className="font-serif text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
                  <AnimatedStatValue target={stat.value} active={statsVisible} />
                </p>
                <p className="text-sm font-medium tracking-wide text-ivory/90">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
