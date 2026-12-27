import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RefreshCw } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/companyInfo';
import { prefersReducedMotion } from '@/lib/gsap';

const TRANSFORMATION_STAGES = [
  {
    year: '2005',
    title: 'Subbiah Furniture Foundation',
    description: `Founded by ${COMPANY_INFO.founderName} as ${COMPANY_INFO.legacyName} in Meignanapuram, Thoothukudi—rooted in handcrafted wooden furniture and precision joinery.`,
  },
  {
    year: '2010',
    title: 'Venga & Teakwood Mastery',
    description:
      'Expanded workshop craftsmanship across seasoned Venga wood beds, custom doors and windows, and intricately carved teakwood temple saparams.',
  },
  {
    year: '2015',
    title: 'Modern Plywood & Mica Craft',
    description:
      'Integrated modern plywood and mica wardrobes, modular cupboards, and tailored storage systems engineered for contemporary homes.',
  },
  {
    year: '2020',
    title: 'Complete Interior Design Studio',
    description:
      'Evolved beyond standalone furniture into full-home interior design—uniting modular kitchens, living rooms, and architectural space planning.',
  },
  {
    year: '2024',
    title: 'Multi-Generational Leadership',
    description:
      'Strengthened studio operations with dedicated leadership across technology, project coordination, and client-focused design strategy.',
  },
  {
    year: 'Present',
    title: 'Subbiah Interiors Today',
    description:
      'Delivering bespoke residential and commercial interiors alongside handcrafted timber furniture—designed around your lifestyle.',
  },
] as const;

export function OurStorySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = prefersReducedMotion();

  const total = TRANSFORMATION_STAGES.length;
  const stepDeg = 360 / total;
  const wheelRotation = -activeIdx * stepDeg;

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, total]);

  const activeStage = TRANSFORMATION_STAGES[activeIdx];

  return (
    <section
      aria-label="Our Transformation"
      className="relative overflow-hidden bg-navy-950 text-ivory"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Asymmetric Wave Bend Top Transition */}
      <div aria-hidden="true" className="w-full leading-none">
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16 lg:h-20"
        >
          <path
            d="M0,0 L1440,0 L1440,34 C1080,82 540,4 0,60 Z"
            fill="#F9F9F9"
          />
          <path
            d="M0,60 C540,4 1080,82 1440,34"
            fill="none"
            stroke="#C6A477"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div
          data-reveal-left
          className="border-b border-ivory/15 pb-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
            Our Transformation • 2005 – Present
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ivory sm:text-4xl lg:text-5xl">
            Every Great Space Begins With a Vision.
          </h2>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Cyclic Orbital Dial with Center Floating Success Icon */}
          <div data-reveal-left className="flex items-center justify-center lg:col-span-5">
            <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[330px] sm:w-[330px]">
              {/* Outer Dashed Orbit */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border border-dashed border-ivory/20"
              />
              {/* Inner Concentric Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-14 rounded-full border border-gold/20"
              />
              {/* Subtle Radial Glow at 3 o'clock active slot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full bg-gold/15 blur-xl"
              />

              {/* Center Floating & Rotating Transformation Icon */}
              <motion.div
                aria-hidden="true"
                animate={
                  reducedMotion
                    ? undefined
                    : { y: [-4, 4, -4], scale: [1, 1.05, 1] }
                }
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute z-10 flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-navy-900/90 text-gold shadow-[0_0_26px_rgba(198,164,119,0.28)]"
              >
                <motion.div
                  animate={reducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                >
                  <RefreshCw className="h-7 w-7" strokeWidth={2} />
                </motion.div>
              </motion.div>

              {/* Rotating Wheel */}
              <div
                className="relative h-full w-full transition-transform duration-700 ease-out"
                style={{ transform: `rotate(${wheelRotation}deg)` }}
              >
                {TRANSFORMATION_STAGES.map((stage, idx) => {
                  const angle = idx * stepDeg;
                  const isActive = idx === activeIdx;
                  return (
                    <div
                      key={stage.year}
                      className="absolute left-1/2 top-1/2"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(132px)`,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        style={{ transform: `rotate(${-angle - wheelRotation}deg)` }}
                        className={`whitespace-nowrap rounded-full px-3 py-1 font-serif transition-all duration-500 ${
                          isActive
                            ? 'scale-110 bg-navy-900/90 text-lg font-bold text-gold shadow-[0_0_18px_rgba(198,164,119,0.35)] ring-1 ring-gold/60'
                            : 'text-xs font-medium text-ivory/45 hover:text-ivory/85'
                        }`}
                      >
                        {stage.year}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Active Year & Narrative (No Right-Side Icons) */}
          <div data-reveal-right className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.year}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <p className="font-serif text-6xl font-bold leading-none tracking-tight text-gold sm:text-7xl lg:text-[5.5rem]">
                  {activeStage.year}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-ivory sm:text-3xl">
                  {activeStage.title}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
                  {activeStage.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Milestone Progress Dots */}
            <div className="mt-8 flex items-center gap-2.5">
              {TRANSFORMATION_STAGES.map((stage, idx) => (
                <button
                  key={stage.year}
                  type="button"
                  aria-label={`View ${stage.year} milestone`}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIdx ? 'w-8 bg-gold' : 'w-2 bg-ivory/25 hover:bg-ivory/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Asymmetric Wave Bend Bottom Transition */}
      <div aria-hidden="true" className="mt-16 w-full leading-none lg:mt-20">
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16 lg:h-20"
        >
          <path
            d="M0,50 C360,4 900,82 1440,24 L1440,84 L0,84 Z"
            fill="#FFFFFF"
          />
          <path
            d="M0,50 C360,4 900,82 1440,24"
            fill="none"
            stroke="#C6A477"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </section>
  );
}
