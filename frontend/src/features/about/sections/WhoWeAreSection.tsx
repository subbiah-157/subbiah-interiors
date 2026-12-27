import { SectionHeading } from '@/components/ui/SectionHeading';

export function WhoWeAreSection() {
  return (
    <section className="border-y border-navy/10 bg-ivory-200/45 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div data-reveal-left className="lg:col-span-6">
            <div className="group overflow-hidden rounded-[5px] bg-ivory-200 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-elevated">
              <img
                data-reveal-image
                src="/assets/interiors/wooden-craftsmanship.jpg"
                alt="Handcrafted timber joinery and interior detailing"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          <div data-reveal-right className="space-y-6 lg:col-span-6">
            <SectionHeading
              eyebrow="Who We Are"
              title="Where Vision Meets Craftsmanship."
            />
            <p className="text-base leading-relaxed text-navy/80">
              Subbiah Interiors is an integrated interior design and custom wooden furniture studio
              rooted in Meignanapuram, Thoothukudi. We unite architectural planning with hands-on
              timber joinery so every space is both visually cohesive and structurally enduring.
            </p>
            <p className="text-sm leading-relaxed text-navy/75">
              From complete home interiors, modular kitchens, and custom wardrobes to seasoned
              Venga wood beds and intricately carved teak doors, our commitment remains constant:
              honest materials, tailored proportions, and thoughtful execution built around how you
              live.
            </p>
            <div className="grid grid-cols-2 gap-6 border-t border-navy/15 pt-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  Identity
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-navy/80">
                  Design-led spatial planning paired with traditional workshop precision.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  Approach
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-navy/80">
                  Personalized consultation, transparent material curation, and clean installation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
