import { Compass, Cpu, Layers, Palette } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/companyInfo';

const VISIONARIES = [
  {
    name: 'Murugan A S',
    role: 'Founder & Chairman',
    focus: 'Vision, strategic leadership and business direction.',
    initials: 'MM',
    imageUrl: COMPANY_INFO.founderImageUrl,
    icon: Compass,
  },
  {
    name: 'Subbiah Muthu M',
    role: 'Chief Executive Officer & Chief Technology Officer (CEO & CTO)',
    focus: 'Business operations, technology, innovation, growth and management.',
    initials: 'SM',
    imageUrl: null,
    icon: Cpu,
  },
  {
    name: 'Rosan M',
    role: 'Chief Operating Officer (COO)',
    focus: 'Project execution, operations and team coordination.',
    initials: 'RM',
    imageUrl: null,
    icon: Layers,
  },
  {
    name: 'Rajadurai M',
    role: 'Chief Business & Design Officer (CBDO)',
    focus: 'Business development, client relationships and interior design strategy.',
    initials: 'RJ',
    imageUrl: null,
    icon: Palette,
  },
] as const;

export function VisionariesSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/20 py-24 text-ivory lg:py-28">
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
        <div
          data-reveal-left
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
            Executive Leadership
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold tracking-tight text-ivory sm:text-5xl lg:text-[3.25rem]">
            Meet the Visionaries
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ivory/80 sm:text-lg">
            The minds behind our vision, leadership, innovation, and commitment to creating
            exceptional spaces.
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold/70" />
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {VISIONARIES.map((person, idx) => {
            const Icon = person.icon;
            return (
              <article
                key={person.name}
                data-reveal-left={idx % 2 === 0 ? '' : undefined}
                data-reveal-right={idx % 2 === 1 ? '' : undefined}
                className="group flex flex-col"
              >
                {/* Layered Architectural Portrait Frame (Referencing Layered Matboard Style) */}
                <div className="relative mx-auto w-full p-2.5">
                  {/* Top-left Champagne Gold offset accent block */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-20 w-20 rounded-[5px] bg-gold transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1"
                  />
                  {/* Bottom-right Midnight Navy offset backing block */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 h-[82%] w-[86%] rounded-[5px] bg-navy-950/85 transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1"
                  />
                  {/* Outer Framed Matboard */}
                  <div className="relative overflow-hidden rounded-[5px] border border-gold/80 bg-ivory/10 p-2.5 backdrop-blur-sm transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-elevated">
                    {/* Inner Gold-Bordered Portrait */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] border border-gold/75 bg-navy-900">
                      {person.imageUrl ? (
                        <img
                          data-reveal-image
                          src={person.imageUrl}
                          alt={person.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-navy-800 via-navy-900 to-navy-950 p-6 text-center">
                          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/45 bg-navy-950/70 text-gold transition-transform duration-500 group-hover:scale-105">
                            <span className="font-serif text-2xl font-bold tracking-wider">
                              {person.initials}
                            </span>
                          </div>
                          <span className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory/50">
                            Executive Portrait
                          </span>
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy-950/70 to-transparent" />
                    </div>
                  </div>
                </div>

                {/* Executive Details */}
                <div className="mt-5 flex-1 border-t border-gold/45 pt-4">
                  <div className="flex items-start gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{person.role}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-ivory transition-colors group-hover:text-gold-light">
                    {person.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/75">{person.focus}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
