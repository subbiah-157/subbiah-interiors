import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BedDouble, Compass, CookingPot, DoorClosed, Sofa, Sparkles } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { ServiceItem } from '@/types/domain';

const INTERIOR_ICONS = [Compass, Sofa, BedDouble, CookingPot, DoorClosed, Sparkles];

interface InteriorDesignSectionProps {
  services: ServiceItem[];
}

export function InteriorDesignSection({ services }: InteriorDesignSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeInterior = services[activeIdx] ?? services[0];

  return (
    <section id="interior-division" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div
        data-reveal-left
        className="flex flex-col justify-between gap-6 border-b border-navy/15 pb-8 md:flex-row md:items-end"
      >
        <SectionHeading
          eyebrow="Interior Design"
          title="Architectural Interiors Tailored to Daily Living"
          description="Complete home interiors, modular kitchens, wardrobes, and commercial spaces designed with warmth and precision."
        />
        <Link
          to="/interior-services"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold-dark"
        >
          Explore All 15 Interior Services
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="mt-14 grid items-stretch gap-12 lg:grid-cols-12">
        {/* Featured Architectural Gallery Column (Slide Left) */}
        <div data-reveal-left className="flex flex-col justify-between gap-5 lg:col-span-6">
          <Link
            to={activeInterior ? `/services/${activeInterior.slug}` : '/interior-services'}
            className="group flex flex-1 flex-col"
          >
            <div className="min-h-[280px] flex-1 overflow-hidden rounded-[5px] bg-ivory-200 transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.01] group-hover:shadow-elevated">
              <img
                data-reveal-image
                src={activeInterior?.heroImageUrl || '/assets/interiors/hero-living-room.jpg'}
                alt={activeInterior?.title || 'Interior Design Showcase'}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            {activeInterior ? (
              <div className="mt-4 flex items-start justify-between gap-4 border-t border-gold/50 pt-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Featured Interior
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-navy transition-colors group-hover:text-gold-dark">
                    {activeInterior.title}
                  </h3>
                  <p className="mt-1 text-sm text-navy/75">{activeInterior.shortDescription}</p>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-gold-dark transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            ) : null}
          </Link>

          {services.length > 1 ? (
            <div className="grid grid-cols-3 gap-3 pt-1">
              {services.slice(0, 3).map((thumb, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`group overflow-hidden rounded-[5px] text-left transition-all duration-300 ${
                      isActive
                        ? 'ring-2 ring-gold ring-offset-2 ring-offset-ivory'
                        : 'opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-ivory-200">
                      <img
                        src={thumb.heroImageUrl || '/assets/interiors/hero-living-room.jpg'}
                        alt={thumb.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Ruled Editorial Index with Icons (Slide Right) */}
        <div
          data-reveal-right
          className="divide-y divide-navy/15 border-y border-navy/15 lg:col-span-6"
        >
          {services.map((service, idx) => {
            const isSelected = idx === activeIdx;
            const Icon = INTERIOR_ICONS[idx % INTERIOR_ICONS.length];
            return (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                className={`group flex items-start justify-between gap-5 py-6 transition-colors ${
                  isSelected ? 'text-navy' : 'text-navy/80 hover:text-navy'
                }`}
              >
                <div className="flex items-start gap-4">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 text-gold-dark transition-colors group-hover:bg-navy group-hover:text-gold">
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl font-semibold transition-colors group-hover:text-gold-dark">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-navy/70">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
                <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
