import { apiFetch, tokenStorage } from '@/lib/apiClient';
import type {
  EnquiryNote,
  EnquiryRecord,
  EnquiryStatus,
  MediaAsset,
  PageResponse,
  ProjectItem,
  ServiceCategory,
  ServiceDivision,
  ServiceItem,
  TestimonialItem,
  WebsiteContentBlock,
  WebsiteSetting,
} from '@/types/domain';

export interface LoginChallenge {
  mfaRequired: boolean;
  mfaSetupRequired: boolean;
  mfaChallengeToken: string | null;
  accessToken?: string | null;
  refreshToken?: string | null;
  role?: 'ADMIN' | null;
  email?: string | null;
  fullName?: string | null;
}

export interface PanelMfaActivatedResponse {
  mfaEnabled: boolean;
  recoveryCodes: string[];
}

export interface MfaSetupData {
  secret: string;
  otpauthUri: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  role: 'ADMIN';
  email: string;
  fullName: string;
  recoveryCodes?: string[] | null;
}

export interface AdminProfile {
  id: string;
  email: string;
  fullName: string;
  mfaEnabled: boolean;
}

export const adminAuthApi = {
  login: (email: string, password: string) =>
    apiFetch<LoginChallenge>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  setupMfa: (mfaChallengeToken: string) =>
    apiFetch<MfaSetupData>('/auth/mfa/setup', {
      method: 'POST',
      body: JSON.stringify({ mfaChallengeToken }),
    }),
  verifySetup: (mfaChallengeToken: string, code: string) =>
    apiFetch<AuthSession>('/auth/mfa/verify-setup', {
      method: 'POST',
      body: JSON.stringify({ mfaChallengeToken, code }),
    }),
  verifyMfa: (mfaChallengeToken: string, code: string) =>
    apiFetch<AuthSession>('/auth/mfa/verify', {
      method: 'POST',
      body: JSON.stringify({ mfaChallengeToken, code }),
    }),
  getMe: () => apiFetch<AdminProfile>('/auth/me', { auth: true }),
  logout: async () => {
    const refreshToken = tokenStorage.getRefreshToken();
    try {
      await apiFetch<void>('/auth/logout', {
        method: 'POST',
        auth: true,
        body: JSON.stringify({ refreshToken }),
      });
    } finally {
      tokenStorage.clear();
    }
  },
};

export const adminApi = {
  getDashboard: () => apiFetch<Record<string, number>>('/admin/dashboard', { auth: true }),
  setupPanelMfa: () => apiFetch<MfaSetupData>('/admin/mfa/setup', { method: 'POST', auth: true }),
  verifyPanelMfaSetup: (code: string) =>
    apiFetch<PanelMfaActivatedResponse>('/admin/mfa/verify-setup', {
      method: 'POST',
      auth: true,
      body: JSON.stringify({ code }),
    }),
  disablePanelMfa: () =>
    apiFetch<void>('/admin/mfa/disable', { method: 'POST', auth: true }),

  listServices: (division?: ServiceDivision) =>
    apiFetch<ServiceItem[]>(`/admin/services${division ? `?division=${division}` : ''}`, { auth: true }),
  createService: (payload: Omit<ServiceItem, 'id'>) =>
    apiFetch<ServiceItem>('/admin/services', { method: 'POST', auth: true, body: JSON.stringify(payload) }),
  updateService: (id: string, payload: Omit<ServiceItem, 'id'>) =>
    apiFetch<ServiceItem>(`/admin/services/${id}`, { method: 'PUT', auth: true, body: JSON.stringify(payload) }),
  deleteService: (id: string) =>
    apiFetch<void>(`/admin/services/${id}`, { method: 'DELETE', auth: true }),

  listCategories: () => apiFetch<ServiceCategory[]>('/admin/categories', { auth: true }),
  createCategory: (payload: Omit<ServiceCategory, 'id'>) =>
    apiFetch<ServiceCategory>('/admin/categories', { method: 'POST', auth: true, body: JSON.stringify(payload) }),
  deleteCategory: (id: string) =>
    apiFetch<void>(`/admin/categories/${id}`, { method: 'DELETE', auth: true }),

  listProjects: () => apiFetch<ProjectItem[]>('/admin/projects', { auth: true }),
  createProject: (payload: Omit<ProjectItem, 'id' | 'images' | 'createdAt'>) =>
    apiFetch<ProjectItem>('/admin/projects', { method: 'POST', auth: true, body: JSON.stringify(payload) }),
  updateProject: (id: string, payload: Omit<ProjectItem, 'id' | 'images' | 'createdAt'>) =>
    apiFetch<ProjectItem>(`/admin/projects/${id}`, { method: 'PUT', auth: true, body: JSON.stringify(payload) }),
  deleteProject: (id: string) =>
    apiFetch<void>(`/admin/projects/${id}`, { method: 'DELETE', auth: true }),
  addProjectImage: (projectId: string, payload: { imageUrl: string; caption?: string; displayOrder: number }) =>
    apiFetch(`/admin/projects/${projectId}/images`, { method: 'POST', auth: true, body: JSON.stringify(payload) }),
  deleteProjectImage: (imageId: string) =>
    apiFetch<void>(`/admin/projects/images/${imageId}`, { method: 'DELETE', auth: true }),

  listEnquiries: (status?: string) =>
    apiFetch<PageResponse<EnquiryRecord>>(`/admin/enquiries${status ? `?status=${status}` : ''}`, { auth: true }),
  updateEnquiryStatus: (id: string, status: EnquiryStatus) =>
    apiFetch<EnquiryRecord>(`/admin/enquiries/${id}/status`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ status }),
    }),
  addEnquiryNote: (id: string, note: string) =>
    apiFetch<EnquiryNote>(`/admin/enquiries/${id}/notes`, {
      method: 'POST',
      auth: true,
      body: JSON.stringify({ note }),
    }),

  listTestimonials: () => apiFetch<TestimonialItem[]>('/admin/testimonials', { auth: true }),
  createTestimonial: (payload: Omit<TestimonialItem, 'id'>) =>
    apiFetch<TestimonialItem>('/admin/testimonials', { method: 'POST', auth: true, body: JSON.stringify(payload) }),
  deleteTestimonial: (id: string) =>
    apiFetch<void>(`/admin/testimonials/${id}`, { method: 'DELETE', auth: true }),

  listContent: () => apiFetch<WebsiteContentBlock[]>('/admin/content', { auth: true }),
  updateContent: (id: string, payload: { title: string; body: string; mediaUrl?: string | null }) =>
    apiFetch<WebsiteContentBlock>(`/admin/content/${id}`, { method: 'PUT', auth: true, body: JSON.stringify(payload) }),

  listSettings: () => apiFetch<WebsiteSetting[]>('/admin/settings', { auth: true }),
  updateSetting: (id: string, settingValue: string) =>
    apiFetch<WebsiteSetting>(`/admin/settings/${id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify({ settingValue }),
    }),

  listMedia: () => apiFetch<MediaAsset[]>('/admin/media', { auth: true }),
  uploadMedia: (file: File, folder = 'subbiah-interiors', altText = '') => {
    const form = new FormData();
    form.append('file', file);
    form.append('folder', folder);
    if (altText) form.append('altText', altText);
    return apiFetch<MediaAsset>('/admin/media/upload', { method: 'POST', auth: true, body: form });
  },
  deleteMedia: (id: string) =>
    apiFetch<void>(`/admin/media/${id}`, { method: 'DELETE', auth: true }),
};
