import { Link } from 'react-router-dom';
import { Armchair, ArrowRight, BedDouble, DoorClosed, Layers, Sofa, Sparkles, Wrench } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { COMPANY_INFO } from '@/lib/companyInfo';
import type { ServiceItem } from '@/types/domain';

const FURNITURE_ICONS = [Layers, Sofa, BedDouble, DoorClosed, Armchair, Wrench];

interface CustomFurnitureSectionProps {
  services: ServiceItem[];
}

export function CustomFurnitureSection({ services }: CustomFurnitureSectionProps) {
  return (
    <section className="border-y border-navy/10 bg-ivory-200/45 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal-right
          className="flex flex-col justify-between gap-6 border-b border-navy/15 pb-8 md:flex-row md:items-end"
        >
          <SectionHeading
            eyebrow="Custom Furniture"
            title="Handcrafted Timber & Modular Furniture"
            description="From Venga wood beds and teak doors to modern plywood-and-mica wardrobes crafted to exact dimensions."
          />
          <Link
            to="/furniture-services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold-dark"
          >
            Explore All 11 Furniture Services
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Verified Timber Craftsmanship Strip (Slide Left) */}
        <div
          data-reveal-left
          className="mt-12 grid gap-10 border-b border-navy/15 pb-14 md:grid-cols-3"
        >
          {COMPANY_INFO.craftsmanshipHighlights.map((item, idx) => {
            const Icon = [BedDouble, DoorClosed, Sparkles][idx] ?? Layers;
            return (
              <div key={item.title} className="group space-y-4">
                <div className="aspect-[16/10] overflow-hidden rounded-[5px] bg-ivory-200 transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.01] group-hover:shadow-elevated">
                  <img
                    data-reveal-image
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex items-start gap-3 border-t border-gold/50 pt-3">
                  <Icon className="mt-1 h-4 w-4 shrink-0 text-gold-dark" strokeWidth={1.8} />
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm text-navy/75">{item.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Furniture Services Ruled Rows with Icons (Slide Right) */}
        <div
          data-reveal-right
          className="mt-12 grid gap-x-14 divide-y divide-navy/15 md:grid-cols-2"
        >
          {services.map((service, idx) => {
            const Icon = FURNITURE_ICONS[idx % FURNITURE_ICONS.length];
            return (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="group flex items-center justify-between gap-5 py-6"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 text-gold-dark transition-colors group-hover:bg-navy group-hover:text-gold">
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl font-semibold text-navy transition-colors group-hover:text-gold-dark">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-navy/75">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-gold-dark transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
