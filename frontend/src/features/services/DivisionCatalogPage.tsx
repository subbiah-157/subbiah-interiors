import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useScrollReveal } from '@/lib/gsap';
import { fetchPublishedServices } from '@/services/publicApi';
import type { ServiceDivision, ServiceItem } from '@/types/domain';

interface DivisionCatalogProps {
  division: ServiceDivision;
  eyebrow: string;
  title: string;
  description: string;
}

export function DivisionCatalogPage({ division, eyebrow, title, description }: DivisionCatalogProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    void fetchPublishedServices(division)
      .then(setServices)
      .finally(() => setLoading(false));
  }, [division]);

  useScrollReveal(ref, [services.length]);

  return (
    <PublicLayout>
      <section ref={ref} className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div data-reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        </div>

        {loading ? (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-80 animate-pulse rounded-2xl bg-ivory-200" />
            ))}
          </div>
        ) : (
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                data-reveal
                className="group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-ivory-50 shadow-subtle transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-elevated"
              >
                <div className="aspect-[4/3] overflow-hidden bg-ivory-200">
                  <img
                    data-reveal-image
                    src={service.heroImageUrl || '/assets/interiors/hero-living-room.jpg'}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-semibold text-navy group-hover:text-gold-dark">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy/75">
                    {service.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy">
                    View Details <ArrowRight className="h-3.5 w-3.5 text-gold-dark transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </PublicLayout>
  );
}
