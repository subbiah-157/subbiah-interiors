import { Compass, Target } from 'lucide-react';

export function VisionMissionSection() {
  return (
    <section className="relative overflow-hidden border-y border-ivory/20 py-24 text-ivory">
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-105 bg-cover bg-center blur-[3px]"
        style={{ backgroundImage: "url('/assets/interiors/wood-grain-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy-950/55 via-navy-950/45 to-navy-950/65 backdrop-blur-[2px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Our Vision */}
          <div data-reveal-left className="space-y-5 border-t border-gold/50 pt-8">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <Compass className="h-4 w-4" />
              <span>Our Vision</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl">
              Shaping Timeless Spaces That Elevate Everyday Living
            </h2>
            <p className="text-base leading-relaxed text-ivory/85">
              To be the most trusted interior design and custom furniture studio—recognized for
              uniting enduring wooden craftsmanship with contemporary architectural thinking so
              every home and workspace feels effortlessly personal.
            </p>
          </div>

          {/* Our Mission */}
          <div data-reveal-right className="space-y-5 border-t border-gold/50 pt-8">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <Target className="h-4 w-4" />
              <span>Our Mission</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl">
              Thoughtful Design, Honest Materials, Lasting Satisfaction
            </h2>
            <p className="text-base leading-relaxed text-ivory/85">
              To deliver bespoke interiors and handcrafted furniture through attentive listening,
              seasoned materials, skilled joinery, and disciplined execution—ensuring every
              detail reflects our client&apos;s lifestyle and stands the test of time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
