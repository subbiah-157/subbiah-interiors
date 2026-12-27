import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { adminAuthApi } from '@/services/adminApi';
import { useAdminAuth } from './AdminAuthContext';

export function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { completeAuth } = useAdminAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const challenge = await adminAuthApi.login(email, password);
      if (!challenge.mfaRequired && challenge.accessToken && challenge.refreshToken) {
        completeAuth(
          {
            accessToken: challenge.accessToken,
            refreshToken: challenge.refreshToken,
            role: 'ADMIN',
            email: challenge.email || email,
            fullName: challenge.fullName || 'Admin',
          },
          false
        );
        navigate('/admin');
        return;
      }
      if (challenge.mfaChallengeToken) {
        sessionStorage.setItem('mfa_challenge_token', challenge.mfaChallengeToken);
      }
      if (challenge.mfaSetupRequired) {
        navigate('/admin/mfa-setup');
      } else {
        navigate('/admin/mfa-verify');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory px-4">
      <div className="w-full max-w-md rounded-3xl border border-navy/10 bg-ivory-50 p-8 shadow-elevated">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="mt-5 font-serif text-3xl font-semibold text-navy">Admin Sign In</h1>
        <p className="mt-1 text-sm text-navy/70">
          Sign in with your admin email and password. TOTP MFA is required if activated in your panel.
        </p>

        {error ? (
          <div role="alert" className="mt-4 rounded-xl border border-navy/25 bg-navy/5 p-3 text-sm text-navy">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-navy/20 bg-ivory px-4 py-3 text-sm text-navy focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-navy/20 bg-ivory px-4 py-3 text-sm text-navy focus:border-gold focus:outline-none"
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-xs font-medium text-navy/65 hover:text-navy">
            Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
