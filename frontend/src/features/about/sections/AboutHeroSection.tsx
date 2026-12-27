import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Armchair,
  ArrowRight,
  Award,
  BedDouble,
  Box,
  Compass,
  CookingPot,
  DoorClosed,
  Frame,
  Hammer,
  Home,
  Lamp,
  Layers,
  Paintbrush,
  Palette,
  PenTool,
  Pin,
  Ruler,
  Sofa,
  Sparkles,
  Star,
  Tv,
  Wrench,
} from 'lucide-react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

const FLOATING_ICONS = [
  { Icon: Armchair, className: 'left-[3%] top-[10%] h-9 w-9 text-gold/30', floatY: -14, duration: 6.2, spin: 360 },
  { Icon: Lamp, className: 'left-[14%] top-[6%] h-8 w-8 text-navy/15', floatY: 11, duration: 7.0, spin: -360 },
  { Icon: Compass, className: 'left-[28%] top-[12%] h-9 w-9 text-gold/25', floatY: -12, duration: 7.6, spin: 360 },
  { Icon: Frame, className: 'left-[42%] top-[7%] h-8 w-8 text-navy/12', floatY: 13, duration: 6.8, spin: -360 },
  { Icon: CookingPot, className: 'right-[44%] top-[18%] h-8 w-8 text-gold/30', floatY: -11, duration: 6.0, spin: 360 },
  { Icon: Home, className: 'right-[28%] top-[8%] h-9 w-9 text-navy/12', floatY: 12, duration: 8.2, spin: -360 },
  { Icon: DoorClosed, className: 'right-[14%] top-[10%] h-9 w-9 text-gold/25', floatY: -13, duration: 7.4, spin: 360 },
  { Icon: Sparkles, className: 'right-[3%] top-[14%] h-7 w-7 text-gold/35', floatY: 10, duration: 5.5, spin: -360 },
  { Icon: Paintbrush, className: 'left-[6%] top-[44%] h-8 w-8 text-navy/12', floatY: -12, duration: 7.3, spin: 360 },
  { Icon: PenTool, className: 'left-[22%] top-[36%] h-7 w-7 text-gold/25', floatY: 11, duration: 6.4, spin: -360 },
  { Icon: Palette, className: 'left-[48%] top-[38%] h-8 w-8 text-gold/25', floatY: -10, duration: 7.8, spin: 360 },
  { Icon: Tv, className: 'right-[46%] top-[52%] h-8 w-8 text-navy/12', floatY: 12, duration: 6.9, spin: -360 },
  { Icon: Sofa, className: 'left-[2%] bottom-[3%] h-10 w-10 text-gold/25', floatY: -10, duration: 8.0, spin: 360 },
  { Icon: Hammer, className: 'left-[26%] bottom-[3%] h-7 w-7 text-navy/12', floatY: 9, duration: 6.6, spin: -360 },
  { Icon: BedDouble, className: 'left-[48%] bottom-[4%] h-9 w-9 text-gold/25', floatY: -10, duration: 7.1, spin: 360 },
  { Icon: Wrench, className: 'right-[38%] bottom-[10%] h-8 w-8 text-navy/12', floatY: 11, duration: 7.7, spin: -360 },
  { Icon: Ruler, className: 'right-[24%] bottom-[8%] h-9 w-9 text-gold/30', floatY: -13, duration: 7.2, spin: 360 },
  { Icon: Box, className: 'right-[12%] bottom-[14%] h-8 w-8 text-navy/12', floatY: 12, duration: 6.5, spin: -360 },
  { Icon: Layers, className: 'right-[3%] bottom-[22%] h-10 w-10 text-gold/25', floatY: -11, duration: 6.8, spin: 360 },
  { Icon: Award, className: 'left-[54%] bottom-[28%] h-7 w-7 text-gold/30', floatY: 10, duration: 5.8, spin: -360 },
] as const;

export function AboutHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const svgFlowRef = useRef<SVGSVGElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const primaryHangRef = useRef<HTMLDivElement>(null);
  const secondaryHangRef = useRef<HTMLDivElement>(null);
  const primaryFrameRef = useRef<HTMLDivElement>(null);
  const secondaryFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // 1. Coordinated entrance timeline connecting text & architectural images
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '[data-about-eyebrow-line]',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.7, transformOrigin: 'left center' },
        0.05
      )
        .fromTo(
          '[data-about-eyebrow]',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.1
        )
        .fromTo(
          '[data-about-title-line]',
          { clipPath: 'inset(0 0 100% 0)', y: 26, opacity: 0 },
          { clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1, duration: 0.85, stagger: 0.14 },
          0.18
        )
        .fromTo(
          '[data-about-desc]',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75 },
          0.42
        )
        .fromTo(
          '[data-about-cta]',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 },
          0.54
        )
        .fromTo(
          '[data-about-meta]',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.66
        )
        .fromTo(
          primaryFrameRef.current,
          { clipPath: 'inset(100% 0 0 0)', opacity: 0.4 },
          { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 1.05, ease: 'power3.inOut' },
          0.2
        )
        .fromTo(
          '[data-about-img-primary]',
          { scale: 1.12 },
          { scale: 1, duration: 1.25, ease: 'power2.out' },
          0.2
        )
        .fromTo(
          secondaryFrameRef.current,
          { clipPath: 'inset(100% 0 0 0)', opacity: 0.4 },
          { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 1.0, ease: 'power3.inOut' },
          0.38
        )
        .fromTo(
          '[data-about-img-secondary]',
          { scale: 1.12 },
          { scale: 1, duration: 1.2, ease: 'power2.out' },
          0.38
        );

      // 2. Flowing background orbs & curves
      gsap.to('[data-about-orb-1]', {
        x: 36,
        y: -24,
        scale: 1.08,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('[data-about-orb-2]', {
        x: -30,
        y: 20,
        scale: 0.94,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('[data-about-curve]', {
        strokeDashoffset: -120,
        duration: 18,
        repeat: -1,
        ease: 'none',
      });

      // 3. Floating & rounding (rotating) Furniture & Interiors background icons
      const iconEls = gsap.utils.toArray<HTMLElement>('[data-about-float-icon]', section);
      iconEls.forEach((el, idx) => {
        const cfg = FLOATING_ICONS[idx];
        if (!cfg) return;
        gsap.to(el, {
          y: cfg.floatY,
          duration: cfg.duration,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(el, {
          rotation: cfg.spin,
          duration: 22 + idx * 2,
          repeat: -1,
          ease: 'none',
        });
      });

      // 4. Lively hanging-pin pendulum sway on the two framed interior photographs
      if (primaryHangRef.current) {
        gsap.fromTo(
          primaryHangRef.current,
          { rotation: -1.8 },
          {
            rotation: 1.8,
            transformOrigin: 'top center',
            duration: 2.0,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      }

      if (secondaryHangRef.current) {
        gsap.fromTo(
          secondaryHangRef.current,
          { rotation: 2.1 },
          {
            rotation: -2.1,
            transformOrigin: 'top center',
            duration: 1.7,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 0.35,
          }
        );
      }

      // 5. Multi-speed scroll parallax connecting text, hanging frames & backdrop
      if (textColRef.current) {
        gsap.to(textColRef.current, {
          yPercent: -6,
          opacity: 0.85,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (primaryHangRef.current) {
        gsap.to(primaryHangRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (secondaryHangRef.current) {
        gsap.to(secondaryHangRef.current, {
          yPercent: -13,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (svgFlowRef.current) {
        gsap.to(svgFlowRef.current, {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white pb-20 pt-14 sm:pb-24 lg:pt-20"
    >
      {/* Flowing Atmospheric Background + Floating/Rotating Furniture & Interiors Icons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          data-about-orb-1
          className="absolute -left-24 -top-20 h-[420px] w-[420px] rounded-full opacity-45 will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(198,164,119,0.22) 0%, rgba(245,240,232,0) 70%)',
          }}
        />
        <div
          data-about-orb-2
          className="absolute -bottom-24 right-1/4 h-[380px] w-[380px] rounded-full opacity-40 will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(198,164,119,0.18) 0%, rgba(245,240,232,0) 70%)',
          }}
        />

        {/* Delicate Flowing SVG Curves */}
        <svg
          ref={svgFlowRef}
          viewBox="0 0 1440 620"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <path
            data-about-curve
            d="M-60,440 C260,340 480,520 820,340 C1080,200 1280,260 1500,140"
            stroke="#C6A477"
            strokeOpacity="0.24"
            strokeWidth="1.25"
            strokeDasharray="10 8"
          />
          <path
            data-about-curve
            d="M-40,490 C300,390 540,560 880,390 C1140,255 1310,305 1510,195"
            stroke="#14213D"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
        </svg>

        {/* Floating & Rotating Furniture & Interiors Icons Behind Content */}
        {FLOATING_ICONS.map(({ Icon, className }, idx) => (
          <div
            key={idx}
            data-about-float-icon
            className={`absolute will-change-transform ${className}`}
          >
            <Icon className="h-full w-full" strokeWidth={1.4} />
          </div>
        ))}
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Text Column */}
          <div ref={textColRef} className="space-y-6 will-change-transform lg:col-span-6">
            <div className="flex items-center gap-3">
              <span
                data-about-eyebrow-line
                className="hidden h-px w-10 bg-gold sm:inline-block"
              />
              <p
                data-about-eyebrow
                className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-dark"
              >
                ABOUT SUBBIAH INTERIORS
              </p>
            </div>

            <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.5rem]">
              <span data-about-title-line className="block">
                More Than Interiors.
              </span>
              <span data-about-title-line className="block">
                A Vision <span className="italic text-gold-dark">Built Around You.</span>
              </span>
            </h1>

            <p
              data-about-desc
              className="max-w-xl text-base leading-relaxed text-navy/80 sm:text-lg"
            >
              At Subbiah Interiors, every room begins with listening. Combining enduring wooden
              craftsmanship with thoughtful spatial design, we shape residences and workspaces that
              feel personal, balanced, and built to last.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                data-about-cta
                to="/contact#contact-enquiry"
                className="group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-navy-800"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                data-about-cta
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white/85 px-7 py-3.5 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-gold-dark"
              >
                Explore Our Projects
              </Link>
            </div>

            {/* Editorial Trust & Specialties Strip (Below Hero Buttons) */}
            <div data-about-meta className="pt-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-navy/85 lg:flex-nowrap lg:whitespace-nowrap">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5 shrink-0 fill-gold text-gold" />
                  <strong className="font-semibold text-navy">38+</strong> Years Craftsmanship
                </span>
                <span aria-hidden="true" className="text-navy/25">|</span>
                <span>
                  <strong className="font-semibold text-navy">10,000+</strong> Satisfied Clients
                </span>
                <span aria-hidden="true" className="text-navy/25">|</span>
                <span>
                  <strong className="font-semibold text-navy">10,000+</strong> Completed Projects
                </span>
              </div>

              <div className="my-3 h-px w-full bg-navy/15" />

              <p className="text-[10px] tracking-[0.08em] text-navy/65 sm:text-[11px] lg:whitespace-nowrap">
                <span className="mr-1.5 font-medium text-navy/55">Specialties:</span>
                <span className="font-semibold uppercase text-navy/80">
                  HOME INTERIORS &bull; MODULAR KITCHENS &bull; VENGA &amp; TEAK WOOD &bull; CUSTOM FURNITURE
                </span>
              </p>
            </div>
          </div>

          {/* Right Architectural Image Composition — Hanging Pin ("Aani Pin") Format */}
          <div className="grid grid-cols-12 items-start gap-5 pt-4 lg:col-span-6">
            {/* Primary Hanging Frame */}
            <div className="col-span-7 flex flex-col items-center">
              {/* Real Push-Pin Icon */}
              <Pin
                aria-hidden="true"
                className="relative z-20 h-5 w-5 rotate-12 fill-gold text-navy drop-shadow-sm"
                strokeWidth={1.8}
              />
              {/* Swinging Cord + Frame */}
              <div
                ref={primaryHangRef}
                className="w-full origin-top will-change-transform"
              >
                <svg
                  viewBox="0 0 200 26"
                  className="mx-auto -mt-1.5 block h-6 w-3/4 text-gold-dark/70"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M100 2 L16 25 M100 2 L184 25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <div
                  ref={primaryFrameRef}
                  className="group cursor-pointer overflow-hidden rounded-[5px] border border-gold/50 bg-ivory-50 p-1.5 shadow-subtle transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-gold hover:shadow-elevated"
                >
                  <div className="overflow-hidden rounded-[3px] bg-ivory-200 transition-all duration-500 group-hover:ring-2 group-hover:ring-gold/50">
                    <img
                      data-about-img-primary
                      src="/assets/interiors/entrance-hall.jpg"
                      alt="Architectural entrance hall crafted by Subbiah Interiors"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Hanging Frame (Offset Lower) */}
            <div className="col-span-5 mt-12 flex flex-col items-center sm:mt-16">
              {/* Real Push-Pin Icon */}
              <Pin
                aria-hidden="true"
                className="relative z-20 h-5 w-5 rotate-12 fill-gold text-navy drop-shadow-sm"
                strokeWidth={1.8}
              />
              {/* Swinging Cord + Frame */}
              <div
                ref={secondaryHangRef}
                className="w-full origin-top will-change-transform"
              >
                <svg
                  viewBox="0 0 200 26"
                  className="mx-auto -mt-1.5 block h-6 w-3/4 text-gold-dark/70"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M100 2 L18 25 M100 2 L182 25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
                <div
                  ref={secondaryFrameRef}
                  className="group cursor-pointer overflow-hidden rounded-[5px] border border-gold/50 bg-ivory-50 p-1.5 shadow-subtle transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:border-gold hover:shadow-elevated"
                >
                  <div className="overflow-hidden rounded-[3px] bg-ivory-200 transition-all duration-500 group-hover:ring-2 group-hover:ring-gold/50">
                    <img
                      data-about-img-secondary
                      src="/assets/interiors/hero-living-room.jpg"
                      alt="Bespoke living room interior with fluted wood paneling"
                      className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
