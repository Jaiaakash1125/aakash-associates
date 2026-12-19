import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { TrainingPage } from './pages/TrainingPage';
import { EnquirePage } from './pages/EnquirePage';
import { ContactPage } from './pages/ContactPage';
import { CareersPage } from './pages/CareersPage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

// Per-page SEO metadata update
const SITE_URL = 'https://www.aakashassociates.net.in';
const DEFAULT_DESCRIPTION =
  'Aakash Associates provides professional accounting, GST, TDS, PF & ESI services and practical Tally, GST & taxation training in Ambattur Industrial Estate, Chennai – 600058.';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Aakash Associates | Accounts & Taxation Services and Training Centre, Chennai',
  '/about': 'About Us | Aakash Associates | Chennai',
  '/services': 'Accounting & Taxation Services | Aakash Associates | Chennai',
  '/training': 'Accounts & GST Training Centre | Aakash Associates | Chennai',
  '/careers': 'Junior Accountant Jobs in Chennai | Aakash Associates',
  '/enquire': 'Register / Enquire | Aakash Associates',
  '/contact': 'Contact | Aakash Associates | Chennai',
};

const PAGE_DESCRIPTIONS: Record<string, string> = {
  '/careers':
    'Aakash Associates is hiring a Junior Accountant in Ambattur, Chennai. Basic accounting knowledge and own two-wheeler required. Call or apply via WhatsApp.',
};

function PageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    document.title = PAGE_TITLES[normalizedPath] ?? PAGE_TITLES['/'];

    const description = PAGE_DESCRIPTIONS[normalizedPath] ?? DEFAULT_DESCRIPTION;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [pathname]);
  return null;
}

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <PageTitle />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/enquire" element={<EnquirePage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* 404 fallback */}
          <Route path="*" element={
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
              <div className="text-7xl mb-4">🔍</div>
              <h1 className="text-3xl font-display font-700 text-charcoal mb-3">Page Not Found</h1>
              <p className="text-muted mb-6">The page you are looking for does not exist.</p>
              <a href="/" className="btn-primary">Go to Home</a>
            </div>
          } />
        </Routes>
      </Layout>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
