import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StickyMobileCTA } from './components/StickyMobileCTA';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DentistsPage } from './pages/DentistsPage';
import { DentistProfilePage } from './pages/DentistProfilePage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { SmileMakeoverPage } from './pages/SmileMakeoverPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { TreatmentInfoPage } from './pages/TreatmentInfoPage';
import { BookingPage } from './pages/BookingPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FaqsPage } from './pages/FaqsPage';
import { ContactPage } from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <span className="inline-flex rounded-full bg-[#EAF7F3] px-3.5 py-1 text-xs font-semibold text-[#075E5A]">
        404 — Page Not Found
      </span>
      <h1 className="mt-4 font-[Manrope] text-3xl font-bold text-[#243746]">
        We couldn’t locate that page.
      </h1>
      <p className="mt-3 text-sm text-[#243746]/80">
        Return to Crea Dental’s homepage or browse our 12 specialized treatments.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-[#075E5A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#168C85]"
        >
          Return Home
        </Link>
        <Link
          to="/treatments"
          className="rounded-full border border-[#D8E4E0] px-6 py-3 text-sm font-semibold text-[#075E5A] hover:bg-[#F7F5F0]"
        >
          View Treatments
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col pb-16 md:pb-0">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/dentists" element={<DentistsPage />} />
            <Route path="/dentists/:slug" element={<DentistProfilePage />} />
            <Route path="/treatments" element={<TreatmentsPage />} />
            <Route path="/treatments/:slug" element={<TreatmentDetailPage />} />
            <Route path="/smile-makeover" element={<SmileMakeoverPage />} />
            <Route path="/technology" element={<TechnologyPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/treatment-information" element={<TreatmentInfoPage />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <StickyMobileCTA />
      </div>
    </BrowserRouter>
  );
}
