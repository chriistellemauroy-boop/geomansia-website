import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { openWhatsApp } from "@/lib/whatsapp";
import type { Consultation, Testimonial } from "@shared/schema";

function ConsultationCard({ consultation }: { consultation: Consultation }) {
  const formatDate = (dateString: string | Date) => {
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
    return date.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getServiceName = (service: string) => {
    const services: { [key: string]: string } = {
      'telephone': 'Voyance par Téléphone',
      'presentiel': 'Consultation en Présentiel',
      'email': 'Voyance par Email',
      'geomancie': 'Séance de Géomancie'
    };
    return services[service] || service;
  };

  const getSubjectName = (subject: string) => {
    const subjects: { [key: string]: string } = {
      'amour': 'Amour et Relations',
      'travail': 'Travail et Carrière',
      'famille': 'Famille',
      'sante': 'Santé et Bien-être',
      'finances': 'Finances',
      'spiritualite': 'Spiritualité',
      'autre': 'Autre'
    };
    return subjects[subject] || subject;
  };

  const contactClient = () => {
    const message = `Bonjour ${consultation.name}, votre demande de consultation ${getServiceName(consultation.service)} a bien été reçue. Je vous recontacte pour planifier votre séance.`;
    if (consultation.phone) {
      const phoneNumber = consultation.phone.replace(/\D/g, '');
      window.open(`https://wa.me/33${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
    }
  };

  return (
    <Card className="mb-4 bg-mystical-midnight/50 border-mystical-gold/20">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-mystical-gold">{consultation.name}</CardTitle>
            <p className="text-mystical-cream/80 text-sm">
              Reçu le {formatDate(consultation.createdAt)}
            </p>
          </div>
          <Badge className="bg-mystical-accent text-white">
            {getServiceName(consultation.service)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="text-mystical-cream">
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <p><strong>Email:</strong> {consultation.email}</p>
            {consultation.phone && <p><strong>Téléphone:</strong> {consultation.phone}</p>}
            {consultation.date && <p><strong>Date souhaitée:</strong> {consultation.date}</p>}
            {consultation.time && <p><strong>Heure:</strong> {consultation.time}</p>}
          </div>
          <div>
            {consultation.duration && <p><strong>Durée:</strong> {consultation.duration} min</p>}
            {consultation.subject && <p><strong>Sujet:</strong> {getSubjectName(consultation.subject)}</p>}
          </div>
        </div>
        {consultation.message && (
          <div className="mb-4">
            <p><strong>Message:</strong></p>
            <p className="bg-mystical-navy/50 p-3 rounded-lg mt-2">{consultation.message}</p>
          </div>
        )}
        <div className="flex gap-2">
          <Button 
            onClick={() => window.open(`mailto:${consultation.email}?subject=Réponse à votre demande de consultation&body=Bonjour ${consultation.name},%0A%0AMerci pour votre demande de consultation ${getServiceName(consultation.service)}.%0A%0A`, '_blank')}
            variant="outline" 
            size="sm"
            className="border-mystical-gold text-mystical-gold hover:bg-mystical-gold hover:text-mystical-navy"
          >
            <i className="fas fa-envelope mr-2"></i>
            Répondre par Email
          </Button>
          {consultation.phone && (
            <Button 
              onClick={contactClient}
              variant="outline" 
              size="sm"
              className="border-green-400 text-green-400 hover:bg-green-400 hover:text-white"
            >
              <i className="fab fa-whatsapp mr-2"></i>
              Contacter sur WhatsApp
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const formatDate = (dateString: string | Date) => {
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
    return date.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getServiceName = (service: string) => {
    const services: { [key: string]: string } = {
      'telephone': 'Voyance par Téléphone',
      'presentiel': 'Consultation en Présentiel',
      'email': 'Voyance par Email',
      'geomancie': 'Séance de Géomancie'
    };
    return services[service] || service;
  };

  return (
    <Card className="mb-4 bg-mystical-midnight/50 border-mystical-gold/20">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-mystical-gold">{testimonial.name}</CardTitle>
            <p className="text-mystical-cream/80 text-sm">
              Reçu le {formatDate(testimonial.createdAt)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex text-mystical-gold">
              {[...Array(5)].map((_, i) => (
                <i 
                  key={i} 
                  className={`fas fa-star ${i < testimonial.rating ? 'text-mystical-gold' : 'text-mystical-cream/30'}`}
                />
              ))}
            </div>
            <Badge 
              className={testimonial.isPublished ? "bg-green-600 text-white" : "bg-gray-600 text-white"}
            >
              {testimonial.isPublished ? "Publié" : "En attente"}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="text-mystical-cream">
        <p className="mb-2"><strong>Service:</strong> {getServiceName(testimonial.service)}</p>
        <p className="mb-2"><strong>Email:</strong> {testimonial.email}</p>
        <p className="mb-2"><strong>Titre:</strong> {testimonial.title}</p>
        <p className="bg-mystical-navy/50 p-3 rounded-lg">{testimonial.content}</p>
      </CardContent>
    </Card>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'consultations' | 'testimonials'>('consultations');
  const [searchTerm, setSearchTerm] = useState('');

  const { data: consultations = [], refetch: refetchConsultations } = useQuery<Consultation[]>({
    queryKey: ["/api/consultations"],
    refetchInterval: 30000, // Actualise toutes les 30 secondes
  });

  const { data: allTestimonials = [], refetch: refetchTestimonials } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials/all"],
    queryFn: async () => {
      // Pour l'instant, on utilisera l'endpoint existant qui ne retourne que les témoignages publiés
      // Dans un vrai système d'admin, il faudrait un endpoint séparé
      const response = await fetch('/api/testimonials');
      if (!response.ok) throw new Error('Failed to fetch testimonials');
      return response.json();
    },
    refetchInterval: 30000,
  });

  const filteredConsultations = consultations.filter(consultation =>
    consultation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    consultation.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    consultation.service.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTestimonials = allTestimonials.filter(testimonial =>
    testimonial.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    testimonial.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    testimonial.service.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-mystical-navy via-mystical-midnight to-mystical-deep text-mystical-cream">
      {/* Header */}
      <header className="bg-mystical-navy/90 backdrop-blur-sm border-b border-mystical-gold/20 p-4">
        <div className="container mx-auto">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <i className="fas fa-eye text-mystical-gold text-2xl"></i>
              <h1 className="text-2xl font-serif font-bold text-mystical-gold">Administration Geomansia</h1>
            </div>
            <Button 
              onClick={() => window.location.href = '/'}
              variant="outline"
              className="border-mystical-gold text-mystical-gold hover:bg-mystical-gold hover:text-mystical-navy"
            >
              <i className="fas fa-home mr-2"></i>
              Retour au site
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-6">
        {/* Navigation Tabs */}
        <div className="flex space-x-4 mb-6">
          <Button
            onClick={() => setActiveTab('consultations')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'consultations' 
                ? 'bg-mystical-gold text-mystical-navy' 
                : 'bg-mystical-midnight/50 text-mystical-cream border border-mystical-gold/30 hover:bg-mystical-gold/20'
            }`}
          >
            <i className="fas fa-calendar-check mr-2"></i>
            Demandes de Consultation ({consultations.length})
          </Button>
          <Button
            onClick={() => setActiveTab('testimonials')}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'testimonials' 
                ? 'bg-mystical-gold text-mystical-navy' 
                : 'bg-mystical-midnight/50 text-mystical-cream border border-mystical-gold/30 hover:bg-mystical-gold/20'
            }`}
          >
            <i className="fas fa-star mr-2"></i>
            Témoignages ({allTestimonials.length})
          </Button>
        </div>

        {/* Search and Refresh */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <Input
              placeholder="Rechercher par nom, email ou service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
            />
          </div>
          <Button
            onClick={() => {
              refetchConsultations();
              refetchTestimonials();
            }}
            className="bg-mystical-accent hover:bg-mystical-accent/80 text-white px-6"
          >
            <i className="fas fa-sync-alt mr-2"></i>
            Actualiser
          </Button>
        </div>

        {/* Content */}
        {activeTab === 'consultations' && (
          <div>
            <h2 className="text-2xl font-serif font-bold text-mystical-gold mb-6">
              Demandes de Consultation
            </h2>
            {filteredConsultations.length === 0 ? (
              <Card className="bg-mystical-midnight/50 border-mystical-gold/20 text-center p-8">
                <i className="fas fa-inbox text-mystical-gold text-4xl mb-4"></i>
                <p className="text-mystical-cream/80">
                  {searchTerm ? "Aucune consultation ne correspond à votre recherche." : "Aucune demande de consultation pour le moment."}
                </p>
              </Card>
            ) : (
              <div>
                {filteredConsultations.map((consultation) => (
                  <ConsultationCard key={consultation.id} consultation={consultation} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'testimonials' && (
          <div>
            <h2 className="text-2xl font-serif font-bold text-mystical-gold mb-6">
              Témoignages Clients
            </h2>
            {filteredTestimonials.length === 0 ? (
              <Card className="bg-mystical-midnight/50 border-mystical-gold/20 text-center p-8">
                <i className="fas fa-star text-mystical-gold text-4xl mb-4"></i>
                <p className="text-mystical-cream/80">
                  {searchTerm ? "Aucun témoignage ne correspond à votre recherche." : "Aucun témoignage pour le moment."}
                </p>
              </Card>
            ) : (
              <div>
                {filteredTestimonials.map((testimonial) => (
                  <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}