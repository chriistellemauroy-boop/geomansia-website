interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
  price: string;
  serviceType: string;
  onBooking: (serviceType: string) => void;
}

function ServiceCard({ image, title, description, price, serviceType, onBooking }: ServiceCardProps) {
  return (
    <div className="bg-mystical-midnight/50 backdrop-blur-sm border border-mystical-gold/20 rounded-2xl p-6 hover:border-mystical-gold/50 transition-all duration-300 hover:transform hover:scale-105">
      <img 
        src={image} 
        alt={title}
        className="w-full h-48 object-cover rounded-xl mb-4" 
      />
      <h4 className="text-xl font-serif font-semibold text-mystical-gold mb-3">{title}</h4>
      <p className="text-mystical-cream/80 mb-4 text-sm">
        {description}
      </p>
      <div className="text-center">
        <div className="text-2xl font-bold text-mystical-gold mb-4">{price}</div>
        <button 
          onClick={() => onBooking(serviceType)}
          className="w-full bg-mystical-accent hover:bg-mystical-accent/80 text-white py-3 rounded-full font-semibold transition-colors duration-300"
          data-testid={`button-book-${serviceType}`}
        >
          Réserver maintenant
        </button>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const handleBooking = (serviceType: string) => {
    const bookingSection = document.getElementById('booking');
    bookingSection?.scrollIntoView({ behavior: 'smooth' });
    
    setTimeout(() => {
      const serviceSelect = document.getElementById('booking-service') as HTMLSelectElement;
      if (serviceSelect) {
        serviceSelect.value = serviceType;
      }
    }, 500);
  };

  const services = [
    {
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Voyance par Téléphone",
      description: "Consultation immédiate où que vous soyez. Guidance spirituelle authentique par un maître expérimenté.",
      price: "à partir de 30€",
      serviceType: "telephone"
    },
    {
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Consultation en Présentiel",
      description: "Rencontre personnelle dans un cadre spirituel authentique pour une connexion profonde.",
      price: "à partir de 50€",
      serviceType: "presentiel"
    },
    {
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Voyance par Email",
      description: "Analyse écrite détaillée de votre situation avec conseils personnalisés et prédictions.",
      price: "à partir de 25€",
      serviceType: "email"
    },
    {
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      title: "Séance de Géomancie",
      description: "Art divinatoire ancien utilisant les énergies terrestres pour révéler votre avenir.",
      price: "à partir de 60€",
      serviceType: "geomancie"
    }
  ];

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-serif font-bold text-mystical-gold mb-4">Nos Services Spirituels</h3>
          <p className="text-lg text-mystical-cream/80 max-w-2xl mx-auto">
            Explorez les mystères de votre destinée à travers nos consultations personnalisées
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={index}
              {...service}
              onBooking={handleBooking}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
