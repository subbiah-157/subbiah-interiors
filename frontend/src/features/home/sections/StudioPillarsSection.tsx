import { Award, Users, Wrench } from 'lucide-react';

const STUDIO_PILLARS = [
  {
    icon: Award,
    title: 'Quality Servicing',
    text: 'Precision finishing and durable materials built for everyday living.',
  },
  {
    icon: Users,
    title: 'Expert Workers',
    text: 'Skilled woodworkers and interior craftsmen with decades of mastery.',
  },
  {
    icon: Wrench,
    title: 'Modern Equipment',
    text: 'Contemporary joinery and installation tooling for exact tolerances.',
  },
] as const;

export function StudioPillarsSection() {
  return (
    <section className="border-b border-navy/10 bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal-left className="grid gap-10 md:grid-cols-3">
          {STUDIO_PILLARS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4 border-l border-gold/60 pl-5">
              <Icon className="mt-0.5 h-8 w-8 shrink-0 text-gold-dark" strokeWidth={1.7} />
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy">{title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-navy/75">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
