import { useEffect, useState } from 'react';
import { AdminLayout } from './AdminLayout';
import { adminApi } from '@/services/adminApi';
import type { EnquiryRecord, EnquiryStatus } from '@/types/domain';

const statuses: EnquiryStatus[] = ['NEW', 'CONTACTED', 'IN_PROGRESS', 'QUOTED', 'CLOSED'];

export function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);

  const load = () => {
    void adminApi.listEnquiries().then((page) => setEnquiries(page.content)).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleStatusChange = async (id: string, status: EnquiryStatus) => {
    await adminApi.updateEnquiryStatus(id, status);
    load();
  };

  return (
    <AdminLayout title="Enquiries Management">
      <div className="space-y-4">
        {enquiries.length === 0 ? (
          <div className="rounded-2xl border border-navy/10 bg-ivory-50 p-8 text-center text-sm text-navy/70">
            No enquiries received yet.
          </div>
        ) : (
          enquiries.map((e) => (
            <div key={e.id} className="rounded-2xl border border-navy/10 bg-ivory-50 p-6 shadow-subtle">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-navy">{e.fullName}</h3>
                  <p className="text-xs text-navy/70">
                    {e.phone} • {e.email} • {e.location}
                  </p>
                </div>
                <select
                  value={e.status}
                  onChange={(ev) => void handleStatusChange(e.id, ev.target.value as EnquiryStatus)}
                  className="rounded-xl border border-navy/20 bg-ivory px-3 py-1.5 text-xs font-semibold text-navy"
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                {e.serviceDivision} • {e.serviceRequirement} • {e.budgetRange}
              </p>
              <p className="mt-2 text-sm text-navy/80">{e.message}</p>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}
