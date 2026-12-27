import { Check, Compass, Hammer, Layers, Sparkles, Star } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Star,
    title: 'Expert Furniture Makers',
    text: 'Experienced craftsmen designing and building with precision and attention to detail.',
  },
  {
    icon: Sparkles,
    title: 'Premium Woods & Materials',
    text: 'Seasoned teak, Venga wood, and moisture-resistant plywood and mica for lasting durability.',
  },
  {
    icon: Layers,
    title: 'Tailored Solutions',
    text: 'Personalized interior and furniture designs fitted to your unique space and lifestyle.',
  },
] as const;

const PROCESS_STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'Consultation & Site Visit',
    text: 'Understand your lifestyle, space dimensions, and budget.',
  },
  {
    step: '02',
    icon: Layers,
    title: 'Design & Material Selection',
    text: 'Curate layouts, woods, mica, and hardware finishes.',
  },
  {
    step: '03',
    icon: Hammer,
    title: 'Precision Fabrication',
    text: 'Handcrafted in our workshop with strict quality checks.',
  },
  {
    step: '04',
    icon: Check,
    title: 'Installation & Handover',
    text: 'Clean on-site fitting and final walkthrough.',
  },
] as const;

export function WhyChooseAndProcessSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="grid gap-16 lg:grid-cols-2">
        <div data-reveal-left>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Built on Precision, Materials, and Trust"
          />
          <ul className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
            {WHY_CHOOSE_ITEMS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-5 py-7">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-dark">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-navy">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal-right>
          <SectionHeading eyebrow="Our Process" title="From Concept to Handover" />
          <ol className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
            {PROCESS_STEPS.map(({ step, icon: Icon, title, text }) => (
              <li key={step} className="flex items-center justify-between gap-6 py-6">
                <div className="flex items-start gap-4">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/45 text-gold-dark">
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Step {step}
                    </span>
                    <h3 className="mt-0.5 font-serif text-xl font-semibold text-navy">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy/75">{text}</p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-serif text-4xl font-bold text-navy/15"
                >
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
