import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { AdminLayout } from './AdminLayout';
import { useAdminAuth } from './AdminAuthContext';
import { adminApi } from '@/services/adminApi';
import type {
  MediaAsset,
  ServiceCategory,
  ServiceDivision,
  TestimonialItem,
  WebsiteContentBlock,
  WebsiteSetting,
} from '@/types/domain';

export function AdminCategoriesPage() {
  const [items, setItems] = useState<ServiceCategory[]>([]);
  const [name, setName] = useState('');
  const [division, setDivision] = useState<ServiceDivision>('INTERIOR');

  const load = () => void adminApi.listCategories().then(setItems).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    await adminApi.createCategory({ division, name, slug, displayOrder: items.length + 1, published: true });
    setName('');
    load();
  };

  return (
    <AdminLayout title="Service Categories">
      <form onSubmit={(e) => void handleCreate(e)} className="mb-6 flex flex-wrap gap-3 rounded-2xl border border-navy/10 bg-ivory-50 p-5">
        <select
          value={division}
          onChange={(e) => setDivision(e.target.value as ServiceDivision)}
          className="rounded-xl border border-navy/20 bg-ivory px-3 py-2 text-sm"
        >
          <option value="INTERIOR">INTERIOR</option>
          <option value="FURNITURE">FURNITURE</option>
        </select>
        <input
          type="text"
          required
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 rounded-xl border border-navy/20 bg-ivory px-3 py-2 text-sm"
        />
        <Button type="submit" size="sm">Add Category</Button>
      </form>
      <div className="space-y-2">
        {items.map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-xl border border-navy/10 bg-ivory-50 p-4">
            <div>
              <span className="mr-2 text-xs font-semibold text-gold-dark">{c.division}</span>
              <span className="font-medium text-navy">{c.name}</span>
            </div>
            <button type="button" onClick={() => void adminApi.deleteCategory(c.id).then(load)} className="text-navy/60 hover:text-navy">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

export function AdminTestimonialsPage() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [clientName, setClientName] = useState('');
  const [projectType, setProjectType] = useState('');
  const [quote, setQuote] = useState('');

  const load = () => void adminApi.listTestimonials().then(setItems).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await adminApi.createTestimonial({ clientName, projectType, quote, rating: 5, published: true });
    setClientName('');
    setProjectType('');
    setQuote('');
    load();
  };

  return (
    <AdminLayout title="Verified Testimonials">
      <form onSubmit={(e) => void handleCreate(e)} className="mb-6 grid gap-3 rounded-2xl border border-navy/10 bg-ivory-50 p-5 md:grid-cols-3">
        <input type="text" required placeholder="Client Name" value={clientName} onChange={(e) => setClientName(e.target.value)} className="rounded-xl border border-navy/20 bg-ivory px-3 py-2 text-sm" />
        <input type="text" required placeholder="Project Type" value={projectType} onChange={(e) => setProjectType(e.target.value)} className="rounded-xl border border-navy/20 bg-ivory px-3 py-2 text-sm" />
        <Button type="submit" size="sm">Publish Testimonial</Button>
        <input type="text" required placeholder="Verified quote" value={quote} onChange={(e) => setQuote(e.target.value)} className="rounded-xl border border-navy/20 bg-ivory px-3 py-2 text-sm md:col-span-3" />
      </form>
      <div className="space-y-2">
        {items.map((t) => (
          <div key={t.id} className="flex items-center justify-between rounded-xl border border-navy/10 bg-ivory-50 p-4">
            <div>
              <p className="font-medium text-navy">{t.clientName} — {t.projectType}</p>
              <p className="text-xs text-navy/70">“{t.quote}”</p>
            </div>
            <button type="button" onClick={() => void adminApi.deleteTestimonial(t.id).then(load)} className="text-navy/60 hover:text-navy">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

export function AdminContentPage() {
  const [blocks, setBlocks] = useState<WebsiteContentBlock[]>([]);
  useEffect(() => { void adminApi.listContent().then(setBlocks).catch(() => {}); }, []);

  return (
    <AdminLayout title="Website Content">
      <div className="space-y-4">
        {blocks.map((b) => (
          <div key={b.id} className="rounded-2xl border border-navy/10 bg-ivory-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">{b.contentKey}</p>
            <h3 className="mt-1 font-serif text-lg font-semibold text-navy">{b.title}</h3>
            <p className="mt-1 text-sm text-navy/75">{b.body}</p>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

export function AdminMediaPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [error, setError] = useState<string | null>(null);
  const load = () => void adminApi.listMedia().then(setAssets).catch(() => {});
  useEffect(() => { load(); }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      await adminApi.uploadMedia(file);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    }
  };

  return (
    <AdminLayout title="Media Library (Cloudinary)">
      <div className="mb-6 rounded-2xl border border-navy/10 bg-ivory-50 p-6">
        <label className="block text-sm font-medium text-navy">Upload Image (JPEG, PNG, WEBP, AVIF)</label>
        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e) => void handleUpload(e)} className="mt-2 text-sm" />
        {error ? <p className="mt-2 text-xs text-navy/80">{error}</p> : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {assets.map((a) => (
          <div key={a.id} className="overflow-hidden rounded-xl border border-navy/10 bg-ivory-50">
            <img src={a.url} alt={a.altText || a.publicId} className="aspect-square w-full object-cover" />
            <div className="flex items-center justify-between p-3 text-xs">
              <span className="truncate">{a.publicId}</span>
              <button type="button" onClick={() => void adminApi.deleteMedia(a.id).then(load)}><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

export function AdminProfilePage() {
  const { admin } = useAdminAuth();
  return (
    <AdminLayout title="Profile & Security">
      <div className="max-w-xl rounded-2xl border border-navy/10 bg-ivory-50 p-6">
        <h3 className="font-serif text-xl font-semibold text-navy">{admin?.fullName}</h3>
        <p className="mt-1 text-sm text-navy/75">{admin?.email}</p>
        <p className="mt-4 inline-block rounded-full bg-gold/25 px-3 py-1 text-xs font-semibold text-navy">
          Role: ADMIN • TOTP MFA: {admin?.mfaEnabled ? 'Enabled' : 'Pending'}
        </p>
      </div>
    </AdminLayout>
  );
}

export function AdminSettingsPage() {
  const [settings, setSettings] = useState<WebsiteSetting[]>([]);
  useEffect(() => { void adminApi.listSettings().then(setSettings).catch(() => {}); }, []);

  return (
    <AdminLayout title="Website Settings">
      <div className="space-y-3">
        {settings.map((s) => (
          <div key={s.id} className="rounded-xl border border-navy/10 bg-ivory-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">{s.settingKey}</p>
            <p className="mt-1 text-sm font-medium text-navy">{s.settingValue}</p>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
