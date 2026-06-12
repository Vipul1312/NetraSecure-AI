import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Introduction from "../components/Introduction";
import Features from "../components/Features";
import WhyChoose from "../components/WhyChoose";
import Showcase from "../components/Showcase";
import HowItWorks from "../components/HowItWorks";
import TrustSecurity from "../components/TrustSecurity";
import UnifiedPlatform from "../components/UnifiedPlatform";
import UrlScanner from "../components/UrlScanner";
import Chatbot from "../components/Chatbot";
import Testimonials from "../components/Testimonials";
import TryNow from "../components/TryNow";
import ContactForm from "../components/ContactForm";
import FinalCTA from "../components/FinalCTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden">
      <Navbar />
      <Hero />
      <Introduction />
      <Features />
      <WhyChoose />
      <Showcase />
      <HowItWorks />
      <TrustSecurity />
      <UnifiedPlatform />
      <UrlScanner />
      <Chatbot />
      <Testimonials />
      <TryNow />
      <ContactForm />
      <FinalCTA />
      <Footer />
    </main>
  );
}