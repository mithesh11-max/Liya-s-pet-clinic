import { Seo } from '../components/ui/Seo';
import { JsonLd } from '../components/ui/JsonLd';
import { Hero } from '../components/sections/Hero';
import { TrustStrip } from '../components/sections/TrustStrip';
import { PatientCategories } from '../components/sections/PatientCategories';
import { AboutPreview } from '../components/sections/AboutPreview';
import { ServicesBento } from '../components/sections/ServicesBento';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { Testimonials } from '../components/sections/Testimonials';
import { Pricing } from '../components/sections/Pricing';
import { Appointment } from '../components/sections/Appointment';
import { Faq } from '../components/sections/Faq';
import { PopularSearches } from '../components/sections/PopularSearches';
import { ContactSection } from '../components/sections/ContactSection';
import { homeFaqs } from '../data/content';
import { clinicSchema, faqSchema, websiteSchema } from '../data/schema';

export function HomePage() {
  return (
    <>
      <Seo page="home" path="/" />
      <JsonLd data={clinicSchema()} id="schema-clinic" />
      <JsonLd data={websiteSchema()} id="schema-website" />
      <JsonLd data={faqSchema(homeFaqs)} id="schema-faq" />

      <Hero />
      <TrustStrip />
      <PatientCategories />
      <AboutPreview />
      <ServicesBento />
      <WhyChooseUs />
      <Testimonials />
      <Pricing />
      <Appointment />
      <Faq />
      <PopularSearches />
      <ContactSection />
    </>
  );
}
