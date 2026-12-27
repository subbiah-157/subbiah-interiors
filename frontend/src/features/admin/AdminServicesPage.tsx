import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AdminLayout } from './AdminLayout';
import { adminApi } from '@/services/adminApi';
import type { ServiceDivision, ServiceItem } from '@/types/domain';

export function AdminServicesPage({ division }: { division: ServiceDivision }) {
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [title, setTitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [published, setPublished] = useState(true);

  const load = () => {
    void adminApi.listServices(division).then(setItems).catch(() => {});
  };

  useEffect(() => {
    load();
  }, [division]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await adminApi.createService({
      division,
      title,
      slug,
      shortDescription,
      fullDescription: shortDescription,
      featured: false,
      published,
      displayOrder: items.length + 1,
    });
    setTitle('');
    setShortDescription('');
    load();
  };

  const togglePublish = async (item: ServiceItem) => {
    await adminApi.updateService(item.id, {
      ...item,
      published: !item.published,
    });
    load();
  };

  const handleDelete = async (id: string) => {
    await adminApi.deleteService(id);
    load();
  };

  return (
    <AdminLayout title={division === 'INTERIOR' ? 'Interior Design Services' : 'Furniture Services'}>
      <form
        onSubmit={(e) => void handleCreate(e)}
        className="mb-8 grid gap-4 rounded-2xl border border-navy/10 bg-ivory-50 p-6 md:grid-cols-4"
      >
        <input
          type="text"
          required
          placeholder="Service Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-xl border border-navy/20 bg-ivory px-3.5 py-2.5 text-sm"
        />
        <input
          type="text"
          required
          placeholder="Short description"
          value={shortDescription}
          onChange={(e) => setShortDescription(e.target.value)}
          className="rounded-xl border border-navy/20 bg-ivory px-3.5 py-2.5 text-sm md:col-span-2"
        />
        <div className="flex items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-xs font-medium">
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
            Published
          </label>
          <Button type="submit" size="sm">Add</Button>
        </div>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-navy/10 bg-ivory-50 p-4"
          >
            <div>
              <h3 className="font-serif text-lg font-semibold text-navy">{item.title}</h3>
              <p className="text-xs text-navy/70">{item.shortDescription}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => void togglePublish(item)}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  item.published ? 'bg-gold/30 text-navy' : 'bg-navy/10 text-navy/60'
                }`}
              >
                {item.published ? 'Published' : 'Draft'}
              </button>
              <button
                type="button"
                aria-label={`Delete ${item.title}`}
                onClick={() => void handleDelete(item.id)}
                className="rounded-lg p-2 text-navy/60 hover:bg-navy/10 hover:text-navy"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
