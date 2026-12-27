import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { submitPublicEnquiry } from '@/services/publicApi';
import { Button } from '@/components/ui/Button';
import type { ServiceDivision } from '@/types/domain';

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  phone: z.string().trim().min(8, 'Please enter a valid phone number'),
  email: z.string().trim().email('Please enter a valid email address'),
  propertyType: z.string().trim().min(2, 'Select or enter property type'),
  serviceDivision: z.enum(['INTERIOR', 'FURNITURE']),
  serviceRequirement: z.string().trim().min(2, 'Specify your service requirement'),
  location: z.string().trim().min(2, 'Enter your city or locality'),
  budgetRange: z.string().trim().min(2, 'Select an approximate budget range'),
  message: z.string().trim().min(10, 'Please share at least 10 characters about your project'),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

interface EnquiryFormProps {
  defaultDivision?: ServiceDivision;
  defaultRequirement?: string;
  submitLabel?: string;
}

export function EnquiryForm({
  defaultDivision = 'INTERIOR',
  defaultRequirement = '',
  submitLabel = 'Submit Enquiry',
}: EnquiryFormProps) {
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      propertyType: 'Residential Home',
      serviceDivision: defaultDivision,
      serviceRequirement: defaultRequirement,
      location: '',
      budgetRange: '₹2L – ₹5L',
      message: '',
    },
  });

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerError(null);
    try {
      const res = await submitPublicEnquiry(values);
      setSubmittedId(res.id);
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : 'Unable to submit enquiry right now. Please call us directly.',
      );
    }
  };

  if (submittedId) {
    return (
      <div
        data-testid="enquiry-success"
        className="rounded-2xl border border-gold/40 bg-white p-8 text-center shadow-subtle"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-gold-dark" />
        <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
          Thank You — Enquiry Received
        </h3>
        <p className="mt-2 text-sm text-navy/75">
          Your reference ID is <span className="font-mono font-semibold text-navy">{submittedId}</span>.
          Our team will review your requirements and reach out shortly.
        </p>
        <Button className="mt-6" variant="secondary" onClick={() => setSubmittedId(null)}>
          Submit Another Enquiry
        </Button>
      </div>
    );
  }

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-sm text-navy placeholder:text-navy/45 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {serverError ? (
        <div role="alert" className="rounded-xl border border-navy/30 bg-navy/5 p-3.5 text-sm text-navy">
          {serverError}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
            Full Name *
          </label>
          <input id="fullName" type="text" placeholder="Your name" className={inputClass} {...register('fullName')} />
          {errors.fullName ? <p className="mt-1 text-xs text-navy/80">{errors.fullName.message}</p> : null}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
            Phone Number *
          </label>
          <input id="phone" type="tel" placeholder="+91 ..." className={inputClass} {...register('phone')} />
          {errors.phone ? <p className="mt-1 text-xs text-navy/80">{errors.phone.message}</p> : null}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
            Email Address *
          </label>
          <input id="email" type="email" placeholder="you@example.com" className={inputClass} {...register('email')} />
          {errors.email ? <p className="mt-1 text-xs text-navy/80">{errors.email.message}</p> : null}
        </div>

        <div>
          <label htmlFor="location" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
            Location *
          </label>
          <input id="location" type="text" placeholder="City / Locality" className={inputClass} {...register('location')} />
          {errors.location ? <p className="mt-1 text-xs text-navy/80">{errors.location.message}</p> : null}
        </div>

        <div>
          <label htmlFor="propertyType" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
            Property Type *
          </label>
          <select id="propertyType" className={inputClass} {...register('propertyType')}>
            <option value="Residential Home">Residential Home</option>
            <option value="Apartment / Flat">Apartment / Flat</option>
            <option value="Villa">Villa</option>
            <option value="Office / Commercial">Office / Commercial</option>
            <option value="Custom Individual Piece">Custom Individual Piece</option>
          </select>
        </div>

        <div>
          <label htmlFor="serviceDivision" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
            Service Division *
          </label>
          <select id="serviceDivision" className={inputClass} {...register('serviceDivision')}>
            <option value="INTERIOR">Interior Design Services</option>
            <option value="FURNITURE">Furniture Services</option>
          </select>
        </div>

        <div>
          <label htmlFor="serviceRequirement" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
            Service Requirement *
          </label>
          <input
            id="serviceRequirement"
            type="text"
            placeholder="e.g. Modular Kitchen, Venga Wood Bed"
            className={inputClass}
            {...register('serviceRequirement')}
          />
          {errors.serviceRequirement ? (
            <p className="mt-1 text-xs text-navy/80">{errors.serviceRequirement.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="budgetRange" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
            Budget Range *
          </label>
          <select id="budgetRange" className={inputClass} {...register('budgetRange')}>
            <option value="Under ₹2L">Under ₹2L</option>
            <option value="₹2L – ₹5L">₹2L – ₹5L</option>
            <option value="₹5L – ₹12L">₹5L – ₹12L</option>
            <option value="₹12L+">₹12L+</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
          Project Details *
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your space, timeline, or preferred materials..."
          className={inputClass}
          {...register('message')}
        />
        {errors.message ? <p className="mt-1 text-xs text-navy/80">{errors.message.message}</p> : null}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {submitLabel}
      </Button>
    </form>
  );
}
