import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { EnquiryForm } from '@/features/enquiries/EnquiryForm';
import { fetchServiceBySlug } from '@/services/publicApi';
import type { ServiceItem } from '@/types/domain';

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const [service, setService] = useState<ServiceItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    void fetchServiceBySlug(slug)
      .then(setService)
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <PublicLayout>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {loading ? (
          <div className="h-96 animate-pulse rounded-2xl bg-ivory-200" />
        ) : !service ? (
          <div className="rounded-2xl border border-navy/10 bg-ivory-50 p-10 text-center">
            <h1 className="font-serif text-3xl font-semibold text-navy">Service Not Found</h1>
            <Link to="/services" className="mt-4 inline-block text-sm font-semibold text-gold-dark">
              Back to Services
            </Link>
          </div>
        ) : (
          <div className="space-y-12">
            <Link
              to={service.division === 'INTERIOR' ? '/interior-services' : '/furniture-services'}
              className="inline-flex items-center gap-2 text-sm font-medium text-navy/75 hover:text-navy"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to {service.division === 'INTERIOR' ? 'Interior Design' : 'Furniture'} Services
            </Link>

            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <img
                  src={service.heroImageUrl || '/assets/interiors/hero-living-room.jpg'}
                  alt={service.title}
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-elevated"
                />
              </div>
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  {service.division === 'INTERIOR' ? 'Interior Design Division' : 'Furniture Division'}
                </p>
                <h1 className="mt-3 font-serif text-4xl font-semibold text-navy">{service.title}</h1>
                <p className="mt-4 text-base leading-relaxed text-navy/80">
                  {service.fullDescription}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-navy/10 bg-ivory-50 p-6 shadow-subtle sm:p-10">
              <h2 className="font-serif text-2xl font-semibold text-navy">
                Enquire About {service.title}
              </h2>
              <p className="mt-1 text-sm text-navy/70">
                Share your requirements and we will prepare a custom estimate.
              </p>
              <div className="mt-6">
                <EnquiryForm
                  defaultDivision={service.division}
                  defaultRequirement={service.title}
                  submitLabel="Request Service Estimate"
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </PublicLayout>
  );
}
