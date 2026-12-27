import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, X } from 'lucide-react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { fetchProjectBySlug } from '@/services/publicApi';
import type { ProjectItem } from '@/types/domain';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const [project, setProject] = useState<ProjectItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    void fetchProjectBySlug(slug)
      .then(setProject)
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <PublicLayout>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {loading ? (
          <div className="h-96 animate-pulse rounded-2xl bg-ivory-200" />
        ) : !project ? (
          <div className="rounded-2xl border border-navy/10 bg-ivory-50 p-10 text-center">
            <h1 className="font-serif text-3xl font-semibold text-navy">Project Not Found</h1>
            <Link to="/projects" className="mt-4 inline-block text-sm font-semibold text-gold-dark">
              Back to Projects
            </Link>
          </div>
        ) : (
          <div className="space-y-10">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-navy/75 hover:text-navy"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Projects
            </Link>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  {project.category}
                </span>
                {project.location ? (
                  <span className="inline-flex items-center gap-1 text-xs text-navy/65">
                    <MapPin className="h-3.5 w-3.5" /> {project.location}
                  </span>
                ) : null}
              </div>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-navy">{project.title}</h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-navy/80">
                {project.description}
              </p>
            </div>

            {project.beforeImageUrl && project.afterImageUrl ? (
              <div className="grid gap-6 rounded-2xl border border-navy/10 bg-ivory-50 p-6 md:grid-cols-2">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-navy/65">Before</p>
                  <img
                    src={project.beforeImageUrl}
                    alt={`${project.title} before`}
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gold-dark">After</p>
                  <img
                    src={project.afterImageUrl}
                    alt={`${project.title} after`}
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            ) : null}

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.images.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setLightboxUrl(img.imageUrl)}
                  className="group overflow-hidden rounded-2xl border border-navy/10 bg-ivory-50 text-left shadow-subtle"
                >
                  <img
                    src={img.imageUrl}
                    alt={img.caption || project.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {img.caption ? (
                    <p className="px-4 py-3 text-xs font-medium text-navy/75">{img.caption}</p>
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {lightboxUrl ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-4"
          onClick={() => setLightboxUrl(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxUrl(null)}
            className="absolute right-5 top-5 rounded-full bg-ivory/15 p-2.5 text-ivory hover:bg-ivory/25"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={lightboxUrl}
            alt="Project preview"
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </PublicLayout>
  );
}
