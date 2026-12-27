import { PublicLayout } from '@/components/layout/PublicLayout';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { COMPANY_INFO } from '@/lib/companyInfo';

export function PrivacyPolicyPage() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Legal" title="Privacy Policy" />
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-navy/80">
          <p>
            {COMPANY_INFO.brandName} collects contact and project enquiry details (such as your name,
            phone number, email address, location, and project requirements) solely to respond to
            consultation and quotation requests.
          </p>
          <p>
            We do not sell or rent customer information to third parties. For questions regarding
            your submitted enquiry data, contact us at {COMPANY_INFO.email}.
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}
