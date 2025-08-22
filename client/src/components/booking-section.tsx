import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { openWhatsApp } from "@/lib/whatsapp";

const bookingSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  service: z.string().min(1, "Veuillez sélectionner un service"),
  date: z.string().optional(),
  time: z.string().optional(),
  duration: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function BookingSection() {
  const { toast } = useToast();

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      date: "",
      time: "",
      duration: "",
      subject: "",
      message: "",
    },
  });

  const createBooking = useMutation({
    mutationFn: async (data: BookingFormData) => {
      const response = await apiRequest("POST", "/api/consultations", data);
      return response.json();
    },
    onSuccess: () => {
      form.reset();
      toast({
        title: "Demande envoyée",
        description: "Votre demande de consultation a été envoyée avec succès ! Nous vous recontacterons dans les plus brefs délais.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.message || "Une erreur est survenue lors de l'envoi de votre demande.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    createBooking.mutate(data);
  };

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="booking" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-serif font-bold text-mystical-gold mb-4">Réservez Votre Consultation</h3>
          <p className="text-lg text-mystical-cream/80 max-w-2xl mx-auto">
            Prenez contact avec notre maître šaman pour une guidance spirituelle personnalisée
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Booking Form */}
          <div>
            <h4 className="text-2xl font-serif font-semibold text-mystical-gold mb-6">Formulaire de Consultation</h4>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-mystical-cream">Nom complet *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                            data-testid="input-booking-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-mystical-cream">Email *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            type="email"
                            className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                            data-testid="input-booking-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-mystical-cream">Téléphone</FormLabel>
                      <FormControl>
                        <Input 
                          {...field}
                          type="tel"
                          className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                          data-testid="input-booking-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-mystical-cream">Type de consultation *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger 
                            id="booking-service"
                            className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                            data-testid="select-booking-service"
                          >
                            <SelectValue placeholder="Choisissez un type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="telephone">Voyance par Téléphone</SelectItem>
                          <SelectItem value="presentiel">Consultation en Présentiel</SelectItem>
                          <SelectItem value="email">Voyance par Email</SelectItem>
                          <SelectItem value="geomancie">Séance de Géomancie</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-mystical-cream">Date préférée</FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            type="date"
                            min={today}
                            className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                            data-testid="input-booking-date"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="time"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-mystical-cream">Heure préférée</FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            type="time"
                            className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                            data-testid="input-booking-time"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-mystical-cream">Durée souhaitée</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger 
                              className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                              data-testid="select-booking-duration"
                            >
                              <SelectValue placeholder="Sélectionnez une durée" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="60">1 heure</SelectItem>
                            <SelectItem value="90">1 heure 30</SelectItem>
                            <SelectItem value="120">2 heures</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-mystical-cream">Sujet de consultation</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger 
                              className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                              data-testid="select-booking-subject"
                            >
                              <SelectValue placeholder="Choisissez un domaine" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="amour">Amour et Relations</SelectItem>
                            <SelectItem value="travail">Travail et Carrière</SelectItem>
                            <SelectItem value="famille">Famille</SelectItem>
                            <SelectItem value="sante">Santé et Bien-être</SelectItem>
                            <SelectItem value="finances">Finances</SelectItem>
                            <SelectItem value="spiritualite">Spiritualité</SelectItem>
                            <SelectItem value="autre">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-mystical-cream">Message détaillé</FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field}
                          rows={4}
                          className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold resize-none"
                          data-testid="textarea-booking-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex items-start space-x-3">
                  <Checkbox 
                    id="privacy" 
                    className="mt-1 accent-mystical-gold"
                    required
                    data-testid="checkbox-booking-privacy"
                  />
                  <label htmlFor="privacy" className="text-sm text-mystical-cream/80">
                    J'accepte que mes données personnelles soient utilisées pour me recontacter concernant ma demande de consultation. 
                    <a href="#" className="text-mystical-gold hover:underline">Politique de confidentialité</a>
                  </label>
                </div>

                <div className="text-center">
                  <Button 
                    type="submit" 
                    disabled={createBooking.isPending}
                    className="bg-gradient-to-r from-mystical-gold to-mystical-accent text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-300"
                    data-testid="button-submit-booking"
                  >
                    {createBooking.isPending ? (
                      <>
                        <i className="fas fa-spinner fa-spin mr-2"></i>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-calendar-check mr-2"></i>
                        Envoyer ma demande de consultation
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h4 className="text-2xl font-serif font-semibold text-mystical-gold mb-6">Contactez-nous Directement</h4>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-6 bg-mystical-midnight/50 rounded-2xl border border-mystical-gold/20">
                <div className="text-green-400 text-3xl">
                  <i className="fab fa-whatsapp"></i>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-mystical-gold">WhatsApp</h5>
                  <p className="text-mystical-cream">+33 757 755 609</p>
                  <p className="text-sm text-mystical-cream/60">Réponse immédiate</p>
                  <button 
                    onClick={openWhatsApp}
                    className="mt-2 text-green-400 hover:text-green-300 font-semibold"
                    data-testid="button-contact-whatsapp"
                  >
                    Ouvrir WhatsApp
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-6 bg-mystical-midnight/50 rounded-2xl border border-mystical-gold/20">
                <div className="text-mystical-gold text-3xl">
                  <i className="fas fa-envelope"></i>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-mystical-gold">Email</h5>
                  <p className="text-mystical-cream">contact@geomansia.elementfx.com</p>
                  <p className="text-sm text-mystical-cream/60">Réponse sous 24h</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-6 bg-mystical-midnight/50 rounded-2xl border border-mystical-gold/20">
                <div className="text-mystical-gold text-3xl">
                  <i className="fas fa-clock"></i>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-mystical-gold">Horaires</h5>
                  <p className="text-mystical-cream">Lundi - Samedi</p>
                  <p className="text-mystical-cream">9h00 - 20h00</p>
                </div>
              </div>
            </div>

            <div className="text-center p-6 bg-mystical-midnight/50 rounded-2xl border border-mystical-gold/20">
              <img 
                src="https://images.unsplash.com/photo-1552693673-1bf958298935?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400" 
                alt="Maître spirituel en méditation" 
                className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-mystical-gold" 
              />
              <h5 className="text-lg font-semibold text-mystical-gold mb-2">Maître Šaman</h5>
              <p className="text-sm text-mystical-cream/80">Plus de 20 ans d'expérience en guidance spirituelle</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
