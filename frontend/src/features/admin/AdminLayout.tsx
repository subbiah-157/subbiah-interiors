import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  FileText,
  FolderKanban,
  Image,
  LayoutDashboard,
  Layers,
  LogOut,
  MessageSquareQuote,
  Settings,
  Shield,
  Sofa,
  Tag,
  Inbox,
} from 'lucide-react';
import { useAdminAuth } from './AdminAuthContext';

const adminNav = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { label: 'Interior Services', to: '/admin/interior-services', icon: Layers },
  { label: 'Furniture Services', to: '/admin/furniture-services', icon: Sofa },
  { label: 'Categories', to: '/admin/categories', icon: Tag },
  { label: 'Enquiries', to: '/admin/enquiries', icon: Inbox },
  { label: 'Testimonials', to: '/admin/testimonials', icon: MessageSquareQuote },
  { label: 'Website Content', to: '/admin/content', icon: FileText },
  { label: 'Media Library', to: '/admin/media', icon: Image },
  { label: 'Profile & Security', to: '/admin/profile', icon: Shield },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

export function AdminLayout({ title, children }: { title: string; children: ReactNode }) {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="flex min-h-screen bg-ivory text-navy">
      <aside className="hidden w-64 shrink-0 flex-col bg-navy text-ivory lg:flex">
        <div className="border-b border-ivory/10 p-6">
          <Link to="/" className="font-serif text-xl font-semibold text-ivory">
            Subbiah Interiors
          </Link>
          <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-gold">Admin Console</p>
        </div>

        <nav className="flex-1 space-y-1 p-4" aria-label="Admin Navigation">
          {adminNav.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gold text-navy-950 font-semibold'
                    : 'text-ivory/80 hover:bg-ivory/10 hover:text-ivory'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-ivory/10 p-4">
          <p className="truncate text-xs text-ivory/70">{admin?.email}</p>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-ivory/20 px-3 py-2 text-xs font-medium text-ivory hover:bg-ivory/10"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-navy/10 bg-ivory-50 px-6">
          <h1 className="font-serif text-2xl font-semibold text-navy">{title}</h1>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-xs font-semibold uppercase tracking-wider text-gold-dark hover:text-navy">
              View Public Site
            </Link>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="rounded-lg border border-navy/20 px-3 py-1.5 text-xs font-medium text-navy lg:hidden"
            >
              Logout
            </button>
          </div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
