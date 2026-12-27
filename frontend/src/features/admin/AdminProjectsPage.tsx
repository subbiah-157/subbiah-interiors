import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AdminLayout } from './AdminLayout';
import { adminApi } from '@/services/adminApi';
import type { ProjectItem } from '@/types/domain';

export function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Interior & Furniture');
  const [location, setLocation] = useState('Thoothukudi');
  const [summary, setSummary] = useState('');

  const load = () => {
    void adminApi.listProjects().then(setProjects).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await adminApi.createProject({
      title,
      slug,
      category,
      location,
      summary,
      description: summary,
      coverImageUrl: '/assets/interiors/hero-living-room.jpg',
      featured: false,
      published: true,
    });
    setTitle('');
    setSummary('');
    load();
  };

  return (
    <AdminLayout title="Projects & Gallery Management">
      <form
        onSubmit={(e) => void handleCreate(e)}
        className="mb-8 grid gap-4 rounded-2xl border border-navy/10 bg-ivory-50 p-6 md:grid-cols-4"
      >
        <input
          type="text"
          required
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-xl border border-navy/20 bg-ivory px-3.5 py-2.5 text-sm"
        />
        <input
          type="text"
          required
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-navy/20 bg-ivory px-3.5 py-2.5 text-sm"
        />
        <input
          type="text"
          required
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="rounded-xl border border-navy/20 bg-ivory px-3.5 py-2.5 text-sm"
        />
        <Button type="submit" size="sm">Create Project</Button>
        <input
          type="text"
          required
          placeholder="Project summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="rounded-xl border border-navy/20 bg-ivory px-3.5 py-2.5 text-sm md:col-span-4"
        />
      </form>

      <div className="space-y-3">
        {projects.map((p) => (
          <div
            key={p.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-navy/10 bg-ivory-50 p-4"
          >
            <div>
              <h3 className="font-serif text-lg font-semibold text-navy">{p.title}</h3>
              <p className="text-xs text-navy/70">
                {p.category} • {p.location || 'Thoothukudi'} • {p.images.length} gallery images
              </p>
            </div>
            <button
              type="button"
              aria-label={`Delete ${p.title}`}
              onClick={() => void adminApi.deleteProject(p.id).then(load)}
              className="rounded-lg p-2 text-navy/60 hover:bg-navy/10 hover:text-navy"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
