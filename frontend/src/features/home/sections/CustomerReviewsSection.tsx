import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote, Star } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { prefersReducedMotion } from '@/lib/gsap';
import type { TestimonialItem } from '@/types/domain';

const VERIFIED_TRUST_SLIDES = [
  {
    id: 'trust-1',
    name: 'Subbiah Interiors',
    subtitle: '10,000+ Satisfied Clients • 10,000+ Projects',
    avatarUrl: '/assets/company/founder.jpg',
    text: 'Built on honest timber craftsmanship, tailored spatial layouts, and dedicated after-installation care across residential and commercial spaces.',
  },
  {
    id: 'trust-2',
    name: 'Interior Design Studio',
    subtitle: 'Modular Kitchens & Living Spaces',
    avatarUrl: '/assets/interiors/hero-living-room.jpg',
    text: 'Precision modular kitchens, wardrobes, false ceilings, and living room interiors designed around your daily routine.',
  },
  {
    id: 'trust-3',
    name: 'Timber Craftsmanship',
    subtitle: 'Venga Wood, Teak & Mica Craft',
    avatarUrl: '/assets/interiors/wooden-craftsmanship.jpg',
    text: 'From seasoned Venga wood beds and teak doors to modern plywood-and-mica cupboards built to exact dimensions.',
  },
  {
    id: 'trust-4',
    name: 'Meignanapuram Workshop',
    subtitle: 'End-to-End Execution & Handover',
    avatarUrl: '/assets/interiors/modular-kitchen.jpg',
    text: 'From consultation and material selection to workshop fabrication and clean on-site handover—all managed under one roof.',
  },
] as const;

interface CustomerReviewsSectionProps {
  testimonials: TestimonialItem[];
}

export function CustomerReviewsSection({ testimonials }: CustomerReviewsSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const slideCount = testimonials.length > 0 ? testimonials.length : VERIFIED_TRUST_SLIDES.length;

  useEffect(() => {
    if (paused || slideCount <= 1 || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slideCount);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, slideCount]);

  return (
    <section id="customer-reviews" className="border-t border-navy/10 bg-ivory-200/45 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal-left
          className="flex flex-col justify-between gap-6 border-b border-navy/15 pb-8 md:flex-row md:items-end"
        >
          <SectionHeading
            eyebrow="Customer Reviews"
            title="Trusted by 10,000+ Homeowners & Businesses"
            description="Verified feedback from clients across residential interiors and custom woodwork."
          />
          <Link
            to="/contact#contact-enquiry"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold-dark"
          >
            Start Your Project With Us
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div
          data-reveal-right
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-12"
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${slideIdx * 100}%)` }}
            >
              {testimonials.length > 0
                ? testimonials.map((t) => (
                    <blockquote key={t.id} className="w-full shrink-0 px-1">
                      <div className="grid items-center gap-8 border-b border-navy/15 pb-10 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                          <div className="flex items-center gap-2 text-gold-dark">
                            <Quote className="h-6 w-6" />
                            <Star className="h-4 w-4 fill-current" />
                          </div>
                          <p className="mt-4 font-serif text-2xl leading-relaxed text-navy sm:text-3xl">
                            “{t.quote}”
                          </p>
                        </div>
                        <footer className="flex items-center gap-4 lg:col-span-4 lg:border-l lg:border-navy/15 lg:pl-8">
                          <img
                            src="/assets/interiors/hero-living-room.jpg"
                            alt={t.clientName}
                            className="h-14 w-14 shrink-0 rounded-full object-cover"
                          />
                          <div>
                            <p className="font-serif text-xl font-semibold text-navy">
                              {t.clientName}
                            </p>
                            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
                              {t.projectType}
                            </p>
                          </div>
                        </footer>
                      </div>
                    </blockquote>
                  ))
                : VERIFIED_TRUST_SLIDES.map((slide) => (
                    <div key={slide.id} className="w-full shrink-0 px-1">
                      <div className="grid items-center gap-8 border-b border-navy/15 pb-10 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                          <div className="flex items-center gap-2 text-gold-dark">
                            <Quote className="h-6 w-6" />
                            <Star className="h-4 w-4 fill-current" />
                          </div>
                          <p className="mt-4 font-serif text-2xl leading-relaxed text-navy sm:text-3xl">
                            {slide.text}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 lg:col-span-4 lg:border-l lg:border-navy/15 lg:pl-8">
                          <img
                            src={slide.avatarUrl}
                            alt={slide.name}
                            className="h-14 w-14 shrink-0 rounded-full object-cover"
                          />
                          <div>
                            <p className="font-serif text-xl font-semibold text-navy">
                              {slide.name}
                            </p>
                            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark">
                              {slide.subtitle}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              {Array.from({ length: slideCount }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View review slide ${idx + 1}`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    slideIdx === idx ? 'w-8 bg-gold-dark' : 'w-2 bg-navy/25 hover:bg-navy/50'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/contact#contact-enquiry"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-navy-800"
              >
                Book Consultation
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-navy/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:border-gold hover:text-gold-dark"
              >
                Contact Studio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
