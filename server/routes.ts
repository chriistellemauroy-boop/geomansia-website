import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertConsultationSchema, insertTestimonialSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Consultation booking endpoint
  app.post("/api/consultations", async (req, res) => {
    try {
      const validatedData = insertConsultationSchema.parse(req.body);
      
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(validatedData.email)) {
        return res.status(400).json({ 
          message: "Format d'email invalide" 
        });
      }
      
      const consultation = await storage.createConsultation(validatedData);
      
      // TODO: Send email notification here
      // This would integrate with nodemailer or similar service
      console.log("New consultation booking:", consultation);
      
      res.status(201).json({ 
        message: "Votre demande de consultation a été enregistrée avec succès",
        consultation 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Données invalides", 
          errors: error.errors 
        });
      }
      console.error("Error creating consultation:", error);
      res.status(500).json({ 
        message: "Erreur lors de l'enregistrement de votre demande" 
      });
    }
  });

  // Get all consultations (admin endpoint)
  app.get("/api/consultations", async (req, res) => {
    try {
      const consultations = await storage.getConsultations();
      res.json(consultations);
    } catch (error) {
      console.error("Error fetching consultations:", error);
      res.status(500).json({ 
        message: "Erreur lors de la récupération des consultations" 
      });
    }
  });

  // Create testimonial
  app.post("/api/testimonials", async (req, res) => {
    try {
      const validatedData = insertTestimonialSchema.parse(req.body);
      
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(validatedData.email)) {
        return res.status(400).json({ 
          message: "Format d'email invalide" 
        });
      }
      
      // Validate rating range
      if (validatedData.rating < 1 || validatedData.rating > 5) {
        return res.status(400).json({ 
          message: "La note doit être entre 1 et 5" 
        });
      }
      
      const testimonial = await storage.createTestimonial(validatedData);
      
      console.log("New testimonial submitted:", testimonial);
      
      res.status(201).json({ 
        message: "Votre témoignage a été soumis avec succès et sera examiné avant publication",
        testimonial 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Données invalides", 
          errors: error.errors 
        });
      }
      console.error("Error creating testimonial:", error);
      res.status(500).json({ 
        message: "Erreur lors de l'enregistrement de votre témoignage" 
      });
    }
  });

  // Get published testimonials
  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getPublishedTestimonials();
      res.json(testimonials);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      res.status(500).json({ 
        message: "Erreur lors de la récupération des témoignages" 
      });
    }
  });

  // Publish testimonial (admin endpoint)
  app.patch("/api/testimonials/:id/publish", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.publishTestimonial(id);
      res.json({ message: "Témoignage publié avec succès" });
    } catch (error) {
      console.error("Error publishing testimonial:", error);
      res.status(500).json({ 
        message: "Erreur lors de la publication du témoignage" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
