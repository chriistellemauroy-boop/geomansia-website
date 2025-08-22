import { openWhatsApp } from "@/lib/whatsapp";

export default function HeroSection() {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img 
          src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Boule de cristal mystique avec bougies" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-mystical-navy via-mystical-midnight/50 to-mystical-deep"></div>
      </div>
      
      <div className="relative container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-mystical-gold animate-float">
            Guidance Spirituelle
          </h2>
          <p className="text-xl md:text-2xl mb-4 text-mystical-cream/90">
            Découvrez votre destinée avec un maître šaman expérimenté.
          </p>
          <p className="text-lg mb-8 text-mystical-cream/80">
            Voyance, géomancie et guidance spirituelle authentique.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={openWhatsApp}
              className="bg-gradient-to-r from-mystical-gold to-mystical-accent text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-300 animate-glow"
              data-testid="button-consultation-immediate"
            >
              <i className="fab fa-whatsapp mr-2"></i>
              Consultation Immédiate
            </button>
            <button 
              onClick={scrollToServices}
              className="border-2 border-mystical-gold text-mystical-gold px-8 py-4 rounded-full font-semibold text-lg hover:bg-mystical-gold hover:text-mystical-navy transition-all duration-300"
              data-testid="button-discover-services"
            >
              Découvrir nos services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
