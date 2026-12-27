import { Compass, Eye, Hammer, HeartHandshake, Layers, Sparkles } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

const PHILOSOPHY_PILLARS = [
  {
    icon: Sparkles,
    title: 'Purposeful Creativity',
    text: 'Every line, texture, and lighting layer is chosen to serve both visual calm and daily comfort.',
  },
  {
    icon: Layers,
    title: 'Functional Precision',
    text: 'Ergonomic layouts and intelligent storage tailored to the exact proportions of your space.',
  },
  {
    icon: Hammer,
    title: 'Uncompromising Craftsmanship',
    text: 'Seasoned teak, Venga wood, and moisture-resistant plywood crafted with disciplined joinery.',
  },
  {
    icon: Eye,
    title: 'Attention to Detail',
    text: 'From grain alignment to hardware tolerances, the smallest finish defines the whole room.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-First Thinking',
    text: 'Clear communication, transparent material guidance, and dedicated support from concept to handover.',
  },
] as const;

export function DesignPhilosophySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div
        data-reveal-left
        className="flex flex-col justify-between gap-6 border-b border-navy/15 pb-8 md:flex-row md:items-end"
      >
        <SectionHeading
          eyebrow="Our Design Philosophy"
          title="Design With Purpose. Create With Passion."
          description="Our work balances architectural clarity with the warmth of natural materials and human-centered detail."
        />
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          <Compass className="h-4 w-4" />
          <span>Form Follows Living</span>
        </div>
      </div>

      <div className="mt-14 grid items-stretch gap-12 lg:grid-cols-12">
        {/* Left Editorial Ruled Pillars */}
        <div data-reveal-left className="divide-y divide-navy/15 border-y border-navy/15 lg:col-span-6">
          {PHILOSOPHY_PILLARS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4 py-6">
              <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-dark">
                <Icon className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="font-serif text-xl font-semibold text-navy">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-navy/75">{text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Architectural Composition */}
        <div data-reveal-right className="flex flex-col gap-5 lg:col-span-6">
          <div className="group flex-1 overflow-hidden rounded-[5px] bg-ivory-200 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-elevated">
            <img
              data-reveal-image
              src="/assets/interiors/luxury-bedroom.jpg"
              alt="Serene bedroom suite with custom Venga wood furniture"
              loading="lazy"
              className="h-full min-h-[260px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div className="group overflow-hidden rounded-[5px] bg-ivory-200 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-elevated">
              <img
                data-reveal-image
                src="/assets/interiors/modular-kitchen.jpg"
                alt="Precision modular kitchen design"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="group overflow-hidden rounded-[5px] bg-ivory-200 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-elevated">
              <img
                data-reveal-image
                src="/assets/interiors/custom-wardrobe.jpg"
                alt="Custom plywood and mica wardrobe finish"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
