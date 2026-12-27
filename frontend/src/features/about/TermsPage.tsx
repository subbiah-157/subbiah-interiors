import { PublicLayout } from '@/components/layout/PublicLayout';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { COMPANY_INFO } from '@/lib/companyInfo';

export function TermsPage() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Legal" title="Terms & Conditions" />
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-navy/80">
          <p>
            Project timelines, material specifications, and pricing quotations provided by{' '}
            {COMPANY_INFO.brandName} are finalized following on-site measurement and written
            approval.
          </p>
          <p>
            Service availability and catalog items displayed on this website are subject to
            confirmation during consultation.
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}
