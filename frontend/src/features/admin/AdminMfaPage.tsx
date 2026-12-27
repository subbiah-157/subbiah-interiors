import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import QRCode from 'qrcode';
import { Button } from '@/components/ui/Button';
import { adminAuthApi, type MfaSetupData } from '@/services/adminApi';
import { useAdminAuth } from './AdminAuthContext';

export function AdminMfaPage({ mode }: { mode: 'verify' | 'setup' }) {
  const [code, setCode] = useState('');
  const [setupData, setSetupData] = useState<MfaSetupData | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [recoveryCodes, setRecoveryCodes] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { completeAuth } = useAdminAuth();

  const challengeToken = sessionStorage.getItem('mfa_challenge_token') || '';

  useEffect(() => {
    if (!challengeToken) {
      navigate('/admin/login');
      return;
    }
    if (mode === 'setup') {
      void adminAuthApi
        .setupMfa(challengeToken)
        .then(async (data) => {
          setSetupData(data);
          setQrDataUrl(await QRCode.toDataURL(data.otpauthUri, { width: 192, margin: 1 }));
        })
        .catch((err) => setError(err instanceof Error ? err.message : 'Unable to initialize MFA setup'));
    }
  }, [challengeToken, mode, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const session =
        mode === 'setup'
          ? await adminAuthApi.verifySetup(challengeToken, code)
          : await adminAuthApi.verifyMfa(challengeToken, code);
      sessionStorage.removeItem('mfa_challenge_token');
      completeAuth(session);
      if (session.recoveryCodes && session.recoveryCodes.length > 0) {
        setRecoveryCodes(session.recoveryCodes);
      } else {
        navigate('/admin');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  if (recoveryCodes) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory px-4">
        <div className="w-full max-w-lg rounded-3xl border border-gold/40 bg-ivory-50 p-8 shadow-elevated">
          <h1 className="font-serif text-3xl font-semibold text-navy">Save Your Recovery Codes</h1>
          <p className="mt-2 text-sm text-navy/75">
            Store these single-use recovery codes securely. They will not be shown again.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl bg-navy p-4 font-mono text-sm text-gold">
            {recoveryCodes.map((rc) => (
              <div key={rc}>{rc}</div>
            ))}
          </div>
          <Button className="mt-6 w-full" onClick={() => navigate('/admin')}>
            Continue to Admin Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory px-4">
      <div className="w-full max-w-md rounded-3xl border border-navy/10 bg-ivory-50 p-8 shadow-elevated">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <h1 className="mt-5 font-serif text-3xl font-semibold text-navy">
          {mode === 'setup' ? 'Set Up Authenticator MFA' : 'Two-Factor Verification'}
        </h1>
        <p className="mt-1 text-sm text-navy/70">
          {mode === 'setup'
            ? 'Scan or enter the secret in Google Authenticator or Microsoft Authenticator, then enter the 6-digit code.'
            : 'Enter the 6-digit code from your authenticator app or a single-use recovery code.'}
        </p>

        {setupData ? (
          <div className="mt-4 rounded-2xl border border-navy/15 bg-ivory p-4 text-xs">
            {qrDataUrl ? (
              <div className="mb-3 flex justify-center rounded-xl bg-white p-3">
                <img src={qrDataUrl} alt="Authenticator QR Code" className="h-44 w-44" />
              </div>
            ) : null}
            <p className="font-semibold text-navy">Manual Secret Key:</p>
            <p className="mt-1 break-all font-mono text-gold-dark">{setupData.secret}</p>
          </div>
        ) : null}

        {error ? (
          <div role="alert" className="mt-4 rounded-xl border border-navy/25 bg-navy/5 p-3 text-sm text-navy">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="mfa-code" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
              Authenticator / Recovery Code
            </label>
            <input
              id="mfa-code"
              type="text"
              required
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-navy/20 bg-ivory px-4 py-3 text-center font-mono text-lg tracking-widest text-navy focus:border-gold focus:outline-none"
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Verifying...' : 'Verify & Sign In'}
          </Button>
        </form>
      </div>
    </div>
  );
}
