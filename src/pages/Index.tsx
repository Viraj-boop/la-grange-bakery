import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SignatureSection from "@/components/SignatureSection";
import ServicesSection from "@/components/ServicesSection";
import ReviewsSection from "@/components/ReviewsSection";
import VisitSection from "@/components/VisitSection";
import HoursSection from "@/components/HoursSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SignatureSection />
      <ServicesSection />
      <ReviewsSection />
      <VisitSection />
      <HoursSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
