import { NavLink } from 'react-router-dom';
import { FolderKanban, Home, Layers, Phone } from 'lucide-react';

const taskbarItems = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Services', to: '/services', icon: Layers },
  { label: 'Projects', to: '/projects', icon: FolderKanban },
  { label: 'Contact', to: '/contact', icon: Phone },
];

export function MobileTaskbar() {
  return (
    <nav
      data-testid="mobile-taskbar"
      aria-label="Mobile Bottom Navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-navy/10 bg-ivory/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <ul className="grid grid-cols-4">
        {taskbarItems.map(({ label, to, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `relative flex min-h-[58px] flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-navy' : 'text-navy/65 hover:text-navy'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 h-0.5 w-10 rounded-full bg-gold transition-all"
                    />
                  ) : null}
                  <Icon className={`h-5 w-5 ${isActive ? 'text-gold-dark' : ''}`} strokeWidth={1.8} />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
