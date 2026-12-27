import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Armchair,
  ArrowDown,
  ArrowRight,
  BedDouble,
  CookingPot,
  DoorClosed,
  Gem,
} from 'lucide-react';
import { gsap } from '@/lib/gsap';

const TOTAL_FRAMES = 20;

function frameUrl(index: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(index)));
  return `/walkthrough-frames/frame-${String(clamped + 1).padStart(3, '0')}.webp`;
}

const HERO_STAGES = [
  {
    id: 'stage-1',
    badge: 'BESPOKE INTERIORS',
    line1: 'Spaces Designed',
    line2: 'Around Your',
    italic: 'Lifestyle.',
    description:
      'Bespoke residential and commercial interiors crafted with refined materials, balanced lighting, and enduring architectural detail.',
    ctaLabel: 'Explore Our Projects',
    ctaTo: '/projects',
    frameIdx: 0,
    pillarIdx: 0,
    maxFrame: 3,
  },
  {
    id: 'stage-2',
    badge: 'LIVING ROOM INTERIORS',
    line1: 'Architectural',
    line2: 'Living Spaces',
    italic: 'Built to Gather',
    description:
      'Fluted wood paneling, custom seating, and balanced ambient lighting tailored to your home across Thoothukudi and beyond.',
    ctaLabel: 'Living Room Designs',
    ctaTo: '/services/living-room-interiors',
    frameIdx: 4,
    pillarIdx: 2,
    maxFrame: 7,
  },
  {
    id: 'stage-3',
    badge: 'MODULAR KITCHENS',
    line1: 'Precision',
    line2: 'Kitchens Made',
    italic: 'For Daily Joy',
    description:
      'Moisture-resistant plywood, premium mica finishes, and ergonomic storage crafted for effortless everyday living.',
    ctaLabel: 'Explore Modular Kitchens',
    ctaTo: '/services/modular-kitchen-design',
    frameIdx: 9,
    pillarIdx: 0,
    maxFrame: 11,
  },
  {
    id: 'stage-4',
    badge: 'BEDROOMS & WARDROBES',
    line1: 'Restful Suites',
    line2: 'With Handcrafted',
    italic: 'Venga & Teak',
    description:
      'Seasoned Venga wood beds, custom wardrobes, and warm recessed lighting engineered for lasting serenity.',
    ctaLabel: 'Bedroom & Wardrobe Craft',
    ctaTo: '/services/bedroom-interiors',
    frameIdx: 13,
    pillarIdx: 1,
    maxFrame: 15,
  },
  {
    id: 'stage-5',
    badge: 'TURNKEY HANDOVER',
    line1: '35+ Years of',
    line2: 'Timber & Interior',
    italic: 'Excellence',
    description:
      'From site visit and design planning to workshop fabrication and clean on-site installation—crafted by Subbiah Interiors.',
    ctaLabel: 'Book a Consultation',
    ctaTo: '/contact#contact-enquiry',
    frameIdx: 18,
    pillarIdx: 4,
    maxFrame: 19,
  },
] as const;

const KEY_FRAMES = HERO_STAGES.map((s) => s.frameIdx);

const HERO_PILLARS = [
  {
    label: 'Modular Kitchens',
    stageIdx: 2,
    icon: CookingPot,
  },
  {
    label: 'Bedroom Interiors',
    stageIdx: 3,
    icon: BedDouble,
  },
  {
    label: 'Living Room Designs',
    stageIdx: 1,
    icon: Armchair,
  },
  {
    label: 'Wardrobes',
    stageIdx: 3,
    icon: DoorClosed,
  },
  {
    label: 'Premium Furniture',
    stageIdx: 4,
    icon: Gem,
  },
] as const;

function stageIndexForFrame(frame: number): number {
  const idx = HERO_STAGES.findIndex((s) => frame <= s.maxFrame);
  return idx === -1 ? HERO_STAGES.length - 1 : idx;
}

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

type DrawableFrame = ImageBitmap | HTMLImageElement;

function getFrameDimensions(frame: DrawableFrame): { width: number; height: number } {
  if (typeof ImageBitmap !== 'undefined' && frame instanceof ImageBitmap) {
    return { width: frame.width, height: frame.height };
  }
  const img = frame as HTMLImageElement;
  return { width: img.naturalWidth, height: img.naturalHeight };
}

function isFrameReady(frame: DrawableFrame | null): frame is DrawableFrame {
  if (!frame) return false;
  if (typeof ImageBitmap !== 'undefined' && frame instanceof ImageBitmap) {
    return frame.width > 0 && frame.height > 0;
  }
  const img = frame as HTMLImageElement;
  return img.complete && img.naturalWidth > 0;
}

export function HeroSection() {
  const pinWrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const framesRef = useRef<(DrawableFrame | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const inFlightRef = useRef<Map<number, Promise<void>>>(new Map());
  const [stageIdx, setStageIdx] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);

  const isMobile = useMediaQuery('(max-width: 767px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const findNearestFrame = useCallback((idx: number): DrawableFrame | null => {
    const direct = framesRef.current[idx];
    if (isFrameReady(direct)) return direct;

    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prev = framesRef.current[idx - offset];
      if (isFrameReady(prev)) return prev;
      const next = framesRef.current[idx + offset];
      if (isFrameReady(next)) return next;
    }
    return null;
  }, []);

  const drawSingleFrame = useCallback(
    (ctx: CanvasRenderingContext2D, frame: DrawableFrame, targetW: number, targetH: number, alpha: number) => {
      const { width: srcW, height: srcH } = getFrameDimensions(frame);
      if (srcW === 0 || srcH === 0) return;

      const imgRatio = srcW / srcH;
      const canvasRatio = targetW / targetH;

      let drawW = targetW;
      let drawH = targetH;
      let dx = 0;
      let dy = 0;

      if (canvasRatio > imgRatio) {
        drawW = targetW;
        drawH = targetW / imgRatio;
        dy = (targetH - drawH) / 2;
      } else {
        drawH = targetH;
        drawW = targetH * imgRatio;
        dx = (targetW - drawW) / 2;
      }

      ctx.globalAlpha = alpha;
      ctx.drawImage(frame, 0, 0, srcW, srcH, dx, dy, drawW, drawH);
    },
    []
  );

  const drawFrame = useCallback(
    (framePos: number, force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      if (!ctxRef.current) {
        ctxRef.current = canvas.getContext('2d', { alpha: false });
      }
      const ctx = ctxRef.current;
      if (!ctx) return;

      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, framePos));
      if (!force && Math.abs(clamped - lastDrawnFrameRef.current) < 0.002) {
        return;
      }

      const targetW = canvas.width;
      const targetH = canvas.height;
      if (targetW === 0 || targetH === 0) return;

      const baseIdx = Math.floor(clamped);
      const nextIdx = Math.min(TOTAL_FRAMES - 1, baseIdx + 1);
      const frac = clamped - baseIdx;

      const baseFrame = findNearestFrame(baseIdx);
      if (!baseFrame) return;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';

      drawSingleFrame(ctx, baseFrame, targetW, targetH, 1);

      if (frac > 0.02 && nextIdx !== baseIdx) {
        const nextFrame = framesRef.current[nextIdx];
        if (isFrameReady(nextFrame)) {
          drawSingleFrame(ctx, nextFrame, targetW, targetH, frac);
        }
      }

      ctx.globalAlpha = 1;
      lastDrawnFrameRef.current = clamped;
      setCanvasReady((prev) => (prev ? prev : true));
    },
    [drawSingleFrame, findNearestFrame]
  );

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      drawFrame(renderedFrameRef.current, true);
    }
  }, [drawFrame]);

  const loadFrame = useCallback(
    (idx: number, isCancelled?: () => boolean): Promise<void> => {
      const existing = framesRef.current[idx];
      if (isFrameReady(existing)) {
        return Promise.resolve();
      }
      const pending = inFlightRef.current.get(idx);
      if (pending) return pending;

      const promise = new Promise<void>((resolve) => {
        let attempt = 0;
        const maxRetries = 2;

        const storeFrame = async (img: HTMLImageElement) => {
          if (isCancelled?.()) {
            inFlightRef.current.delete(idx);
            resolve();
            return;
          }
          try {
            if (typeof img.decode === 'function') {
              await img.decode();
            }
            if (typeof createImageBitmap === 'function' && !isCancelled?.()) {
              const bitmap = await createImageBitmap(img);
              if (isCancelled?.()) {
                bitmap.close();
                inFlightRef.current.delete(idx);
                resolve();
                return;
              }
              framesRef.current[idx] = bitmap;
            } else {
              framesRef.current[idx] = img;
            }
          } catch {
            framesRef.current[idx] = img;
          }

          inFlightRef.current.delete(idx);
          if (Math.abs(idx - renderedFrameRef.current) <= 2) {
            drawFrame(renderedFrameRef.current, true);
          }
          resolve();
        };

        const tryLoad = () => {
          if (isCancelled?.()) {
            inFlightRef.current.delete(idx);
            resolve();
            return;
          }
          const img = new window.Image();
          img.decoding = 'async';
          img.onload = () => {
            void storeFrame(img);
          };
          img.onerror = () => {
            if (attempt < maxRetries && !isCancelled?.()) {
              attempt += 1;
              setTimeout(tryLoad, 250 * attempt);
            } else {
              inFlightRef.current.delete(idx);
              resolve();
            }
          };
          img.src = frameUrl(idx);
        };

        tryLoad();
      });

      inFlightRef.current.set(idx, promise);
      return promise;
    },
    [drawFrame]
  );

  useEffect(() => {
    syncCanvasSize();
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', syncCanvasSize);
      return () => window.removeEventListener('resize', syncCanvasSize);
    }

    const observer = new ResizeObserver(() => syncCanvasSize());
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [syncCanvasSize]);

  useEffect(() => {
    let cancelled = false;
    const isCancelled = () => cancelled;
    const remaining: number[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (!KEY_FRAMES.includes(i as never)) remaining.push(i);
    }

    (async () => {
      await loadFrame(KEY_FRAMES[0], isCancelled);
      if (cancelled) return;
      drawFrame(renderedFrameRef.current, true);

      await Promise.all(KEY_FRAMES.slice(1).map((frame) => loadFrame(frame, isCancelled)));

      if (cancelled || isMobile || reducedMotion) return;

      const batchSize = 5;
      for (let i = 0; i < remaining.length; i += batchSize) {
        if (cancelled) break;
        await Promise.all(
          remaining.slice(i, i + batchSize).map((frame) => loadFrame(frame, isCancelled))
        );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [drawFrame, isMobile, loadFrame, reducedMotion]);

  useEffect(() => {
    const frames = framesRef.current;
    return () => {
      frames.forEach((f) => {
        if (typeof ImageBitmap !== 'undefined' && f instanceof ImageBitmap) {
          f.close();
        }
      });
    };
  }, []);

  useEffect(() => {
    if (isMobile || reducedMotion || !pinWrapperRef.current) return;

    let rafId = 0;
    const tick = () => {
      const target = targetFrameRef.current;
      const current = renderedFrameRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.002) {
        const next = Math.abs(diff) < 0.01 ? target : current + diff * 0.18;
        renderedFrameRef.current = next;
        drawFrame(next);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const ctx = gsap.context(() => {
      const state = { frame: 0 };
      gsap.to(state, {
        frame: TOTAL_FRAMES - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: pinWrapperRef.current,
          start: 'top top',
          end: '+=2000',
          pin: true,
          scrub: true,
          anticipatePin: 1,
          fastScrollEnd: true,
          onUpdate: () => {
            targetFrameRef.current = state.frame;
            const nextStage = stageIndexForFrame(state.frame);
            setStageIdx((prev) => (prev === nextStage ? prev : nextStage));
          },
        },
      });
    }, pinWrapperRef);

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [drawFrame, isMobile, reducedMotion]);

  const previewStage = (targetStageIdx: number) => {
    setStageIdx(targetStageIdx);
    const targetFrame = HERO_STAGES[targetStageIdx].frameIdx;
    void loadFrame(targetFrame);
    if (reducedMotion || isMobile) {
      targetFrameRef.current = targetFrame;
      renderedFrameRef.current = targetFrame;
      drawFrame(targetFrame, true);
      return;
    }

    const animState = { frame: renderedFrameRef.current };
    gsap.to(animState, {
      frame: targetFrame,
      duration: 0.75,
      ease: 'power2.out',
      onUpdate: () => {
        targetFrameRef.current = animState.frame;
        renderedFrameRef.current = animState.frame;
        drawFrame(animState.frame);
      },
    });
  };

  const activeStage = HERO_STAGES[stageIdx];
  const showHeroOverlay = stageIdx === 0;

  return (
    <section id="home-hero" className="bg-navy-950 text-ivory">
      <div ref={pinWrapperRef} className="w-full">
        {/* Full-Bleed Edge-to-Edge Hero Walkthrough Canvas */}
        <div className="relative h-[92vh] min-h-[600px] w-full overflow-hidden bg-navy-950 lg:h-screen">
          <img
            src={frameUrl(0)}
            alt="Subbiah Interiors luxury home walkthrough"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 block h-full w-full transition-opacity duration-200 ${
              canvasReady ? 'opacity-100' : 'opacity-0'
            }`}
            aria-label="Luxury home interior walkthrough sequence"
          />

          {/* Top & Bottom subtle edge scrims only — no dark background scrim before the door */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950/65 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy-950/45 to-transparent"
          />

          {/* Hero Content Container */}
          <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 pb-5 pt-24 sm:px-8 lg:px-10 lg:pb-6 lg:pt-24">
            <div className="my-auto max-w-[360px] pb-4 sm:max-w-[410px] lg:max-w-[430px]">
              <AnimatePresence mode="wait">
                {showHeroOverlay ? (
                  <motion.div
                    key={activeStage.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    <h1 className="font-serif text-4xl font-bold leading-[1.06] tracking-tight text-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-[3.35rem]">
                      {activeStage.line1}
                      <br />
                      {activeStage.line2}
                      <br />
                      <span className="font-serif italic font-semibold text-gold">
                        {activeStage.italic}
                      </span>
                    </h1>

                    <p className="text-sm leading-relaxed text-ivory/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] sm:text-base">
                      {activeStage.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1.5">
                      <Link
                        to={activeStage.ctaTo}
                        className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold tracking-wide text-navy-950 shadow-elevated transition-colors hover:bg-gold-light sm:text-sm"
                      >
                        <span>{activeStage.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                      <Link
                        to="/contact#contact-enquiry"
                        className="inline-flex items-center gap-2 rounded-full border border-ivory/65 px-6 py-3 text-xs font-medium tracking-wide text-ivory drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)] transition-colors hover:border-gold hover:text-gold-light sm:text-sm"
                      >
                        Get a Quote
                      </Link>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Bottom Floating Glass Service Dock Bar */}
            <div className="space-y-2.5">
              <div className="hidden items-center justify-between gap-4 rounded-full border border-ivory/20 bg-navy-950/50 px-4 py-2 text-ivory shadow-elevated backdrop-blur-md md:flex">
                <div className="flex flex-1 items-center justify-between divide-x divide-ivory/15">
                  {HERO_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <button
                        key={pillar.label}
                        type="button"
                        onClick={() => previewStage(pillar.stageIdx)}
                        className="flex flex-1 items-center justify-center gap-2 px-3 py-1 text-left text-ivory transition-colors hover:text-gold-light"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-current" strokeWidth={1.8} />
                        <span className="whitespace-nowrap text-xs font-semibold">
                          {pillar.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <Link
                  to="/services"
                  aria-label="Explore all services"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ivory/25 bg-ivory/15 text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-navy-950"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="hidden items-center justify-center gap-4 md:flex">
                <span className="h-px flex-1 bg-ivory/20" />
                <a
                  href="#interior-division"
                  aria-label="Scroll to interior design services"
                  className="flex h-7 w-5 items-center justify-center rounded-full border border-ivory/40 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <ArrowDown className="h-3 w-3 animate-bounce" />
                </a>
                <span className="h-px flex-1 bg-ivory/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
