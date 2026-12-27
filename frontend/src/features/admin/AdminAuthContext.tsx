import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { tokenStorage } from '@/lib/apiClient';
import { adminAuthApi, type AdminProfile, type AuthSession } from '@/services/adminApi';

interface AdminAuthContextValue {
  admin: AdminProfile | null;
  loading: boolean;
  completeAuth: (session: AuthSession, mfaEnabled?: boolean) => void;
  refreshProfile: () => Promise<void>;
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = tokenStorage.getAccessToken();
    if (!token) {
      setLoading(false);
      return;
    }
    void adminAuthApi
      .getMe()
      .then(setAdmin)
      .catch(() => {
        tokenStorage.clear();
        setAdmin(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const completeAuth = (session: AuthSession, mfaEnabled = true) => {
    tokenStorage.setTokens(session.accessToken, session.refreshToken);
    setAdmin({
      id: 'admin',
      email: session.email,
      fullName: session.fullName,
      mfaEnabled,
    });
  };

  const refreshProfile = async () => {
    const profile = await adminAuthApi.getMe();
    setAdmin(profile);
  };

  const logout = async () => {
    await adminAuthApi.logout();
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider value={{ admin, loading, completeAuth, refreshProfile, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  return ctx;
}

export function ProtectedAdminRoute({ children }: { children: ReactNode }) {
  const { admin, loading } = useAdminAuth();
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory text-navy">
        <p className="text-sm font-medium">Verifying admin session...</p>
      </div>
    );
  }
  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
}
