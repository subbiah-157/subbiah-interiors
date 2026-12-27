import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useScrollReveal } from '@/lib/gsap';

export function ServicesHubPage() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref);

  return (
    <PublicLayout>
      <section ref={ref} className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div data-reveal>
          <SectionHeading
            eyebrow="Our Two Divisions"
            title="Interior Design & Custom Furniture Solutions"
            description="Explore our dedicated Interior Design division and handcrafted Furniture division. Publication status and details are managed live from the Admin Dashboard."
          />
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <Link
            to="/interior-services"
            data-reveal
            className="group overflow-hidden rounded-3xl border border-navy/10 bg-ivory-50 shadow-subtle transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-elevated"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                data-reveal-image
                src="/assets/interiors/modular-kitchen.jpg"
                alt="Interior Design Services"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Division A
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-navy">
                Interior Design Services
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/75">
                Complete home interiors, modular kitchens, wardrobes, false ceilings, pooja rooms,
                lighting, space planning, and commercial interiors.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-gold-dark">
                Explore Interior Services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <Link
            to="/furniture-services"
            data-reveal
            className="group overflow-hidden rounded-3xl border border-navy/10 bg-ivory-50 shadow-subtle transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-elevated"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                data-reveal-image
                src="/assets/interiors/dining-interior.jpg"
                alt="Furniture Services"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Division B
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-navy">
                Furniture Services
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/75">
                Custom furniture, Venga wood beds, teakwood doors &amp; windows, dining tables,
                sofas, wardrobes, and office furniture.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-gold-dark">
                Explore Furniture Services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
