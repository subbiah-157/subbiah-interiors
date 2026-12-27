import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';

export function NotFoundPage() {
  return (
    <PublicLayout>
      <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">404</p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm text-navy/75">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-8 rounded-full bg-navy px-7 py-3 text-sm font-medium text-ivory hover:bg-navy-800"
        >
          Return Home
        </Link>
      </section>
    </PublicLayout>
  );
}
