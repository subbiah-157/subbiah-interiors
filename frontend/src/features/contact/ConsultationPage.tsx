import { PublicLayout } from '@/components/layout/PublicLayout';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EnquiryForm } from '@/features/enquiries/EnquiryForm';

export function ConsultationPage() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Design Consultation"
          title="Book a Consultation"
          description="Meet with our design and woodworking specialists to plan your home interior or custom furniture."
        />
        <div className="mt-10 rounded-3xl border border-navy/10 bg-ivory-50 p-6 shadow-subtle sm:p-10">
          <EnquiryForm submitLabel="Book Consultation" />
        </div>
      </section>
    </PublicLayout>
  );
}
