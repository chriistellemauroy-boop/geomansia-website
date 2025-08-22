import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StarRating from "@/components/ui/star-rating";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Testimonial } from "@shared/schema";

const testimonialSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  service: z.string().min(1, "Veuillez sélectionner un service"),
  rating: z.number().min(1).max(5),
  title: z.string().min(1, "Le titre est requis"),
  content: z.string().min(10, "Le témoignage doit contenir au moins 10 caractères"),
});

type TestimonialFormData = z.infer<typeof testimonialSchema>;

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-mystical-midnight/50 backdrop-blur-sm border border-mystical-gold/20 rounded-2xl p-6">
      <div className="flex items-center mb-4">
        <div className="flex text-mystical-gold">
          {[...Array(5)].map((_, i) => (
            <i 
              key={i} 
              className={`fas fa-star ${i < testimonial.rating ? 'text-mystical-gold' : 'text-mystical-cream/30'}`}
            />
          ))}
        </div>
        <span className="ml-2 text-mystical-cream/60 text-sm">
          {testimonial.service === 'telephone' && 'Voyance par Téléphone'}
          {testimonial.service === 'presentiel' && 'Consultation en Présentiel'}
          {testimonial.service === 'email' && 'Voyance par Email'}
          {testimonial.service === 'geomancie' && 'Séance de Géomancie'}
        </span>
      </div>
      <h4 className="text-lg font-semibold text-mystical-gold mb-2">{testimonial.title}</h4>
      <p className="text-mystical-cream/80 mb-4">{testimonial.content}</p>
      <p className="text-mystical-cream/60 text-sm">— {testimonial.name}</p>
    </div>
  );
}

export default function TestimonialsSection() {
  const [rating, setRating] = useState(5);
  const { toast } = useToast();

  const { data: testimonials = [] } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const form = useForm<TestimonialFormData>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      name: "",
      email: "",
      service: "",
      rating: 5,
      title: "",
      content: "",
    },
  });

  const createTestimonial = useMutation({
    mutationFn: async (data: TestimonialFormData) => {
      const response = await apiRequest("POST", "/api/testimonials", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/testimonials"] });
      form.reset();
      setRating(5);
      toast({
        title: "Témoignage envoyé",
        description: "Merci pour votre témoignage ! Il sera examiné et publié après validation.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erreur",
        description: error.message || "Une erreur est survenue lors de l'envoi de votre témoignage.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: TestimonialFormData) => {
    createTestimonial.mutate({ ...data, rating });
  };

  return (
    <section id="testimonials" className="py-20 bg-mystical-midnight/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-serif font-bold text-mystical-gold mb-4">Témoignages de nos Consultants</h3>
          <p className="text-lg text-mystical-cream/80 max-w-2xl mx-auto">
            Découvrez les expériences transformatrices de ceux qui ont fait confiance à notre guidance
          </p>
        </div>

        <div className="mb-16">
          {testimonials.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          ) : (
            <div className="text-center text-mystical-cream/60 py-8">
              <i className="fas fa-star text-mystical-gold text-2xl mb-4"></i>
              <p>Aucun témoignage publié pour le moment.</p>
            </div>
          )}
        </div>

        <div className="max-w-2xl mx-auto">
          <h4 className="text-2xl font-serif font-semibold text-mystical-gold mb-6 text-center">
            Partagez Votre Expérience
          </h4>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-mystical-cream">Votre nom</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                          data-testid="input-testimonial-name"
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
                      <FormLabel className="text-mystical-cream">Email</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="email"
                          className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                          data-testid="input-testimonial-email"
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
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-mystical-cream">Service consulté</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger 
                            className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                            data-testid="select-testimonial-service"
                          >
                            <SelectValue placeholder="Sélectionnez un service" />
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
                
                <div>
                  <label className="block text-mystical-cream mb-2">Note</label>
                  <StarRating rating={rating} onRatingChange={setRating} />
                </div>
              </div>

              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-mystical-cream">Titre de votre témoignage</FormLabel>
                    <FormControl>
                      <Input 
                        {...field}
                        className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold"
                        data-testid="input-testimonial-title"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-mystical-cream">Votre témoignage</FormLabel>
                    <FormControl>
                      <Textarea 
                        {...field}
                        rows={5}
                        className="bg-mystical-navy/50 border-mystical-gold/30 text-mystical-cream focus:border-mystical-gold resize-none"
                        data-testid="textarea-testimonial-content"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="text-center">
                <Button 
                  type="submit" 
                  disabled={createTestimonial.isPending}
                  className="bg-gradient-to-r from-mystical-gold to-mystical-accent text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-300"
                  data-testid="button-submit-testimonial"
                >
                  {createTestimonial.isPending ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane mr-2"></i>
                      Publier mon témoignage
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
