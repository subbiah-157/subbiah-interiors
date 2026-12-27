import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminAuthProvider, ProtectedAdminRoute } from '@/features/admin/AdminAuthContext';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { TapRipple } from '@/components/ui/TapRipple';
import { HomePage } from '@/features/home/HomePage';

const AboutPage = lazy(() => import('@/features/about/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicesHubPage = lazy(() => import('@/features/services/ServicesHubPage').then((m) => ({ default: m.ServicesHubPage })));
const InteriorServicesPage = lazy(() => import('@/features/interior-services/InteriorServicesPage').then((m) => ({ default: m.InteriorServicesPage })));
const FurnitureServicesPage = lazy(() => import('@/features/furniture-services/FurnitureServicesPage').then((m) => ({ default: m.FurnitureServicesPage })));
const ServiceDetailPage = lazy(() => import('@/features/services/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })));
const ProjectsPage = lazy(() => import('@/features/projects/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const ProjectDetailPage = lazy(() => import('@/features/projects/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })));
const ContactPage = lazy(() => import('@/features/contact/ContactPage').then((m) => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() => import('@/features/about/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('@/features/about/TermsPage').then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() => import('@/features/home/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

const AdminLoginPage = lazy(() => import('@/features/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminMfaPage = lazy(() => import('@/features/admin/AdminMfaPage').then((m) => ({ default: m.AdminMfaPage })));
const AdminDashboardPage = lazy(() => import('@/features/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));
const AdminProjectsPage = lazy(() => import('@/features/admin/AdminProjectsPage').then((m) => ({ default: m.AdminProjectsPage })));
const AdminServicesPage = lazy(() => import('@/features/admin/AdminServicesPage').then((m) => ({ default: m.AdminServicesPage })));
const AdminEnquiriesPage = lazy(() => import('@/features/admin/AdminEnquiriesPage').then((m) => ({ default: m.AdminEnquiriesPage })));
const AdminCategoriesPage = lazy(() => import('@/features/admin/AdminResourcePages').then((m) => ({ default: m.AdminCategoriesPage })));
const AdminTestimonialsPage = lazy(() => import('@/features/admin/AdminResourcePages').then((m) => ({ default: m.AdminTestimonialsPage })));
const AdminContentPage = lazy(() => import('@/features/admin/AdminResourcePages').then((m) => ({ default: m.AdminContentPage })));
const AdminMediaPage = lazy(() => import('@/features/admin/AdminResourcePages').then((m) => ({ default: m.AdminMediaPage })));
const AdminProfilePage = lazy(() => import('@/features/admin/AdminResourcePages').then((m) => ({ default: m.AdminProfilePage })));
const AdminSettingsPage = lazy(() => import('@/features/admin/AdminResourcePages').then((m) => ({ default: m.AdminSettingsPage })));

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory text-navy">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-navy/20 border-t-gold" />
    </div>
  );
}

export function App() {
  return (
    <AdminAuthProvider>
      <TapRipple />
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesHubPage />} />
            <Route path="/interior-services" element={<InteriorServicesPage />} />
            <Route path="/furniture-services" element={<FurnitureServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/get-a-quote" element={<Navigate to="/contact#contact-enquiry" replace />} />
            <Route path="/book-consultation" element={<Navigate to="/contact#contact-enquiry" replace />} />
            <Route path="/faq" element={<Navigate to="/contact#faq" replace />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />

            {/* Admin Auth & MFA Routes */}
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin/mfa-verify" element={<AdminMfaPage mode="verify" />} />
            <Route path="/admin/mfa-setup" element={<AdminMfaPage mode="setup" />} />

            {/* Protected Admin Dashboard Routes (ROLE: ADMIN only) */}
            <Route path="/admin" element={<ProtectedAdminRoute><AdminDashboardPage /></ProtectedAdminRoute>} />
            <Route path="/admin/projects" element={<ProtectedAdminRoute><AdminProjectsPage /></ProtectedAdminRoute>} />
            <Route path="/admin/interior-services" element={<ProtectedAdminRoute><AdminServicesPage division="INTERIOR" /></ProtectedAdminRoute>} />
            <Route path="/admin/furniture-services" element={<ProtectedAdminRoute><AdminServicesPage division="FURNITURE" /></ProtectedAdminRoute>} />
            <Route path="/admin/categories" element={<ProtectedAdminRoute><AdminCategoriesPage /></ProtectedAdminRoute>} />
            <Route path="/admin/enquiries" element={<ProtectedAdminRoute><AdminEnquiriesPage /></ProtectedAdminRoute>} />
            <Route path="/admin/testimonials" element={<ProtectedAdminRoute><AdminTestimonialsPage /></ProtectedAdminRoute>} />
            <Route path="/admin/content" element={<ProtectedAdminRoute><AdminContentPage /></ProtectedAdminRoute>} />
            <Route path="/admin/media" element={<ProtectedAdminRoute><AdminMediaPage /></ProtectedAdminRoute>} />
            <Route path="/admin/profile" element={<ProtectedAdminRoute><AdminProfilePage /></ProtectedAdminRoute>} />
            <Route path="/admin/settings" element={<ProtectedAdminRoute><AdminSettingsPage /></ProtectedAdminRoute>} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AdminAuthProvider>
  );
}
export default App;
