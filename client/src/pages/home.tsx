import { useState } from "react";
import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import TestimonialsSection from "@/components/testimonials-section";
import BookingSection from "@/components/booking-section";
import FloatingWhatsApp from "@/components/floating-whatsapp";
import SuccessModal from "@/components/success-modal";

export default function Home() {
  const [successModal, setSuccessModal] = useState({
    isOpen: false,
    title: "",
    message: ""
  });
  return (
    <div className="min-h-screen bg-gradient-to-br from-mystical-navy via-mystical-midnight to-mystical-deep text-mystical-cream">
      {/* Header */}
      <header className="relative z-50 bg-mystical-navy/90 backdrop-blur-sm border-b border-mystical-gold/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <i className="fas fa-eye text-mystical-gold text-2xl animate-glow"></i>
              <h1 className="text-2xl font-serif font-bold text-mystical-gold">Geomansia</h1>
            </div>
            
            <div className="hidden md:flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <i className="fab fa-whatsapp text-green-400"></i>
                <span>+33 757 755 609</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-envelope text-mystical-gold"></i>
                <span>contact@geomansia.elementfx.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-clock text-mystical-gold"></i>
                <span>Lun-Sam 9h-20h</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <HeroSection />
      <ServicesSection />
      <TestimonialsSection />
      <BookingSection />

      {/* Footer */}
      <footer className="py-12 bg-mystical-navy/80 border-t border-mystical-gold/20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <i className="fas fa-eye text-mystical-gold text-3xl animate-glow"></i>
              <h2 className="text-3xl font-serif font-bold text-mystical-gold">Geomansia</h2>
            </div>
            <p className="text-mystical-cream/80 mb-6 max-w-md mx-auto">
              Votre guide spirituel pour découvrir les mystères de votre destinée.
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              <button 
                onClick={() => window.open('https://wa.me/33757755609?text=Bonjour, je souhaite une consultation spirituelle.', '_blank')}
                className="text-green-400 hover:text-green-300 transition-colors duration-300"
                data-testid="footer-whatsapp"
              >
                <i className="fab fa-whatsapp text-2xl"></i>
              </button>
              <a 
                href="mailto:contact@geomansia.elementfx.com" 
                className="text-mystical-gold hover:text-mystical-gold/80 transition-colors duration-300"
                data-testid="footer-email"
              >
                <i className="fas fa-envelope text-2xl"></i>
              </a>
              <a 
                href="/admin" 
                className="text-mystical-cream/60 hover:text-mystical-gold transition-colors duration-300"
                data-testid="footer-admin"
              >
                <i className="fas fa-cog text-2xl"></i>
              </a>
            </div>
            <p className="text-mystical-cream/60 text-sm">
              © 2024 Geomansia. Tous droits réservés. | Guidance spirituelle authentique
            </p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
      <SuccessModal 
        isOpen={successModal.isOpen}
        onClose={() => setSuccessModal({ isOpen: false, title: "", message: "" })}
        title={successModal.title}
        message={successModal.message}
      />
    </div>
  );
}
