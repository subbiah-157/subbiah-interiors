import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useScrollReveal } from '@/lib/gsap';
import { fetchPublishedProjects } from '@/services/publicApi';
import type { ProjectItem } from '@/types/domain';

export function ProjectsPage() {
  const ref = useRef<HTMLDivElement>(null);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    void fetchPublishedProjects()
      .then(setProjects)
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['ALL', ...unique];
  }, [projects]);

  const filtered = useMemo(
    () =>
      selectedCategory === 'ALL'
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [projects, selectedCategory],
  );

  useScrollReveal(ref, [filtered.length]);

  return (
    <PublicLayout>
      <section ref={ref} className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div data-reveal>
          <SectionHeading
            eyebrow="Portfolio"
            title="Projects & Craftsmanship Gallery"
            description="Explore completed residential interiors, custom wardrobes, Venga wood beds, and traditional teakwood installations."
          />
        </div>

        <div className="mt-10 flex flex-wrap gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-navy text-ivory shadow-subtle'
                  : 'border border-navy/20 bg-ivory-50 text-navy hover:border-gold hover:bg-ivory-200'
              }`}
            >
              {cat === 'ALL' ? 'All Projects' : cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 animate-pulse rounded-3xl bg-ivory-200" />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {filtered.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                data-reveal
                className="group overflow-hidden rounded-3xl border border-navy/10 bg-ivory-50 shadow-subtle transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-elevated"
              >
                <div className="aspect-[16/10] overflow-hidden bg-ivory-200">
                  <img
                    data-reveal-image
                    src={project.coverImageUrl || '/assets/interiors/hero-living-room.jpg'}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      {project.category}
                    </span>
                    {project.location ? (
                      <span className="inline-flex items-center gap-1 text-xs text-navy/60">
                        <MapPin className="h-3.5 w-3.5" />
                        {project.location}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-navy group-hover:text-gold-dark">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/75">{project.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </PublicLayout>
  );
}
