import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { ProjectItem } from '@/types/domain';

interface FeaturedProjectsSectionProps {
  projects: ProjectItem[];
}

export function FeaturedProjectsSection({ projects }: FeaturedProjectsSectionProps) {
  return (
    <section className="relative overflow-hidden border-y border-ivory/20 py-24 text-ivory">
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-105 bg-cover bg-center blur-[3px]"
        style={{ backgroundImage: "url('/assets/interiors/wood-grain-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy-950/45 via-navy-950/30 to-navy-950/50 backdrop-blur-[2px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal-left
          className="flex flex-col justify-between gap-6 border-b border-ivory/15 pb-8 md:flex-row md:items-end"
        >
          <SectionHeading
            eyebrow="Portfolio"
            title="Featured Projects & Craftsmanship"
            description="Selected residential, storage, and traditional teakwood installations."
            light
          />
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-light"
          >
            Explore Full Portfolio
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {projects.map((project, idx) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              data-reveal-left={idx % 2 === 0 ? '' : undefined}
              data-reveal-right={idx % 2 === 1 ? '' : undefined}
              className="group block"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-[5px] bg-navy-900 transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.01] group-hover:shadow-elevated">
                <img
                  data-reveal-image
                  src={project.coverImageUrl || '/assets/interiors/hero-living-room.jpg'}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-5 border-t border-gold/40 pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  {project.category}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-ivory transition-colors group-hover:text-gold-light">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">{project.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
