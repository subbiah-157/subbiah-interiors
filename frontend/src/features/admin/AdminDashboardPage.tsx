import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, ShieldOff, X } from 'lucide-react';
import QRCode from 'qrcode';
import { AdminLayout } from './AdminLayout';
import { useAdminAuth } from './AdminAuthContext';
import { Button } from '@/components/ui/Button';
import { adminApi, type MfaSetupData } from '@/services/adminApi';

export function AdminDashboardPage() {
  const [stats, setStats] = useState<Record<string, number>>({});
  const { admin, refreshProfile } = useAdminAuth();
  const [setupData, setSetupData] = useState<MfaSetupData | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [recoveryCodes, setRecoveryCodes] = useState<string[] | null>(null);
  const [mfaError, setMfaError] = useState<string | null>(null);
  const [mfaToast, setMfaToast] = useState<string | null>(null);
  const [mfaBusy, setMfaBusy] = useState(false);

  useEffect(() => {
    void adminApi.getDashboard().then(setStats).catch(() => {});
  }, []);

  useEffect(() => {
    if (!mfaToast) return;
    const timer = window.setTimeout(() => setMfaToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [mfaToast]);

  const cards = [
    { label: 'Total Projects', value: stats.totalProjects ?? 0, to: '/admin/projects' },
    { label: 'Total Services', value: stats.totalServices ?? 0, to: '/admin/interior-services' },
    { label: 'New Enquiries', value: stats.newEnquiries ?? 0, to: '/admin/enquiries' },
    { label: 'Total Enquiries', value: stats.totalEnquiries ?? 0, to: '/admin/enquiries' },
  ];

  const handleStartMfa = async () => {
    setMfaError(null);
    setRecoveryCodes(null);
    setMfaBusy(true);
    try {
      const data = await adminApi.setupPanelMfa();
      const qr = await QRCode.toDataURL(data.otpauthUri, { width: 200, margin: 1 });
      setSetupData(data);
      setQrDataUrl(qr);
    } catch (err) {
      setMfaError(err instanceof Error ? err.message : 'Unable to start MFA setup');
    } finally {
      setMfaBusy(false);
    }
  };

  const handleVerifyMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    setMfaError(null);
    setMfaBusy(true);
    try {
      const res = await adminApi.verifyPanelMfaSetup(code);
      setSetupData(null);
      setQrDataUrl(null);
      setCode('');
      setRecoveryCodes(res.recoveryCodes);
      await refreshProfile();
      setMfaToast('Authenticator connected! Two-Factor Authentication is now active.');
    } catch (err) {
      setMfaError(err instanceof Error ? err.message : 'Invalid authenticator code');
    } finally {
      setMfaBusy(false);
    }
  };

  const handleDisableMfa = async () => {
    setMfaError(null);
    setMfaBusy(true);
    try {
      await adminApi.disablePanelMfa();
      setSetupData(null);
      setQrDataUrl(null);
      setRecoveryCodes(null);
      await refreshProfile();
      setMfaToast('Two-Factor Authentication has been disabled.');
    } catch (err) {
      setMfaError(err instanceof Error ? err.message : 'Unable to disable MFA');
    } finally {
      setMfaBusy(false);
    }
  };

  return (
    <AdminLayout title="Dashboard">
      {mfaToast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 top-5 z-50 flex items-center gap-3 rounded-2xl border border-gold/50 bg-navy px-5 py-3.5 text-sm font-medium text-ivory shadow-elevated"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" />
          <span>{mfaToast}</span>
          <button
            type="button"
            onClick={() => setMfaToast(null)}
            aria-label="Dismiss notification"
            className="ml-2 rounded-lg p-1 text-ivory/70 transition-colors hover:bg-ivory/10 hover:text-ivory"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : null}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            to={c.to}
            className="rounded-2xl border border-navy/10 bg-ivory-50 p-6 shadow-subtle transition-all hover:border-gold"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-navy/65">{c.label}</p>
            <p className="mt-3 font-serif text-4xl font-semibold text-navy">{c.value}</p>
          </Link>
        ))}
      </div>

      <section className="mt-8 rounded-2xl border border-navy/10 bg-ivory-50 p-6 shadow-subtle">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold">
              {admin?.mfaEnabled ? <ShieldCheck className="h-5 w-5" /> : <ShieldOff className="h-5 w-5" />}
            </div>
            <div>
              <h2 className="font-serif text-xl font-semibold text-navy">
                Two-Factor Authentication (TOTP MFA)
              </h2>
              <p className="text-sm text-navy/70">
                {admin?.mfaEnabled
                  ? 'Active — Authenticator code required on every admin sign in.'
                  : 'Optional — Activate here to require Google/Microsoft Authenticator on sign in.'}
              </p>
            </div>
          </div>

          {admin?.mfaEnabled ? (
            <Button variant="secondary" disabled={mfaBusy} onClick={handleDisableMfa}>
              {mfaBusy ? 'Updating...' : 'Disable MFA'}
            </Button>
          ) : !setupData ? (
            <Button disabled={mfaBusy} onClick={handleStartMfa}>
              {mfaBusy ? 'Preparing...' : 'Enable MFA'}
            </Button>
          ) : null}
        </div>

        {mfaError ? (
          <div role="alert" className="mt-4 rounded-xl border border-navy/25 bg-navy/5 p-3 text-sm text-navy">
            {mfaError}
          </div>
        ) : null}

        {setupData ? (
          <form onSubmit={handleVerifyMfa} className="mt-5 space-y-4 rounded-xl border border-navy/15 bg-ivory p-5">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              {qrDataUrl ? (
                <div className="shrink-0 rounded-xl border border-navy/15 bg-white p-3">
                  <img
                    src={qrDataUrl}
                    alt="Authenticator App QR Code"
                    className="h-44 w-44"
                  />
                </div>
              ) : null}
              <div className="space-y-2 text-xs">
                <p className="text-sm font-semibold text-navy">
                  1. Scan this QR code in Google Authenticator or Microsoft Authenticator
                </p>
                <p className="text-navy/70">
                  Or enter the manual secret key below, then enter the 6-digit code to activate MFA.
                </p>
                <div className="pt-1">
                  <p className="font-semibold text-navy">Manual Secret Key:</p>
                  <p className="mt-0.5 break-all font-mono text-gold-dark">{setupData.secret}</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-end gap-3">
              <div className="min-w-[200px] flex-1">
                <label htmlFor="panel-mfa-code" className="block text-xs font-semibold uppercase tracking-wider text-navy/80">
                  2. Enter 6-Digit Authenticator Code
                </label>
                <input
                  id="panel-mfa-code"
                  type="text"
                  inputMode="numeric"
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="123456"
                  className="mt-1.5 w-full rounded-xl border border-navy/20 bg-white px-4 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
                />
              </div>
              <Button type="submit" disabled={mfaBusy}>
                {mfaBusy ? 'Activating...' : 'Activate MFA'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setSetupData(null);
                  setQrDataUrl(null);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        ) : null}

        {recoveryCodes ? (
          <div className="mt-5 rounded-xl border border-gold/40 bg-ivory p-4">
            <p className="text-sm font-semibold text-navy">
              MFA Activated — Save Your Single-Use Recovery Codes
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-navy p-4 font-mono text-sm text-gold sm:grid-cols-4">
              {recoveryCodes.map((rc) => (
                <div key={rc}>{rc}</div>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </AdminLayout>
  );
}
