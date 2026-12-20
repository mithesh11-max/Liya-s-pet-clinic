import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollManager } from './components/global/ScrollManager';
import { IntroProvider } from './components/global/IntroContext';
import { CinematicIntro } from './components/global/CinematicIntro';
import { AnimalGreeting } from './components/global/AnimalGreeting';
import { MobileWhatsAppCta } from './components/global/MobileWhatsAppCta';
import { PawClickEffect } from './components/global/PawClickEffect';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServicePage } from './pages/ServicePage';
import { LocationPage } from './pages/LocationPage';
import { ContactPage } from './pages/ContactPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { servicePageList } from './data/services';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative min-h-[60vh] outline-none"
    >
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        {servicePageList.map((service) => (
          <Route key={service.slug} path={service.slug} element={<ServicePage slug={service.slug.replace('/services/', '')} />} />
        ))}
        <Route path="/location/kothanur-bengaluru" element={<LocationPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/book-appointment" element={<BookAppointmentPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
}

function ConditionalOverlays() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <>
      {!isHome ? <AnimalGreeting /> : null}
      <MobileWhatsAppCta />
    </>
  );
}

/**
 * Root application shell. Wrap with HelmetProvider and a Router in the entry
 * files (main.tsx for the browser, entry-server.tsx for static prerendering).
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <IntroProvider>
        <ScrollManager />
        <Navbar />
        <CinematicIntro />
        <div className="relative flex min-h-screen flex-col overflow-x-clip">
          <div className="flex-1">
            <AnimatedRoutes />
          </div>
          <Footer />
        </div>
        <ConditionalOverlays />
        <PawClickEffect />
      </IntroProvider>
    </MotionConfig>
  );
}
