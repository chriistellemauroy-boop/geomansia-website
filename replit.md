# Overview

This is a modern spiritual consultation and divination web application called "Geomansia" built with React, TypeScript, and Express. The application provides an online platform for spiritual services including tarot readings, geomancy consultations, phone/email consultations, and in-person sessions. Users can book appointments, submit testimonials, and contact the spiritual practitioner through multiple channels including an integrated WhatsApp chat feature.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with a simple single-page application structure
- **UI Components**: Radix UI primitives with shadcn/ui component system for consistent design
- **Styling**: Tailwind CSS with custom mystical theme colors and animations
- **State Management**: React Hook Form for form handling, TanStack Query for server state management
- **Form Validation**: Zod schemas integrated with React Hook Form using @hookform/resolvers

## Backend Architecture  
- **Runtime**: Node.js with Express.js RESTful API
- **Language**: TypeScript with ES modules
- **Database Layer**: Drizzle ORM with type-safe SQL queries and schema management
- **API Design**: RESTful endpoints for consultations and testimonials with comprehensive error handling
- **Development**: Hot reload with Vite development server in middleware mode

## Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect configured for Neon serverless database
- **Tables**: 
  - `users` - Basic user authentication with username/password
  - `consultations` - Booking requests with contact info, service type, and scheduling details
  - `testimonials` - User reviews with ratings, service type, and publication status
- **Schema Management**: Drizzle Kit for migrations and schema synchronization

## Authentication & Security
- Session-based authentication preparation (users table exists but not fully implemented)
- Input validation using Zod schemas on both client and server
- SQL injection protection through parameterized queries via Drizzle ORM
- Basic error handling and request logging middleware

## External Integrations
- **WhatsApp Integration**: Custom utility for cross-platform WhatsApp messaging (mobile app vs web)
- **Email Preparation**: Architecture ready for email notifications (nodemailer integration planned)
- **Responsive Design**: Mobile-first approach with FontAwesome icons
- **Development Tools**: Replit-specific plugins for development environment integration

## Key Design Patterns
- **Shared Schema**: Common TypeScript types and Zod validations shared between client and server
- **Repository Pattern**: Storage abstraction layer with interface-based design for database operations  
- **Component Composition**: Modular UI components with props-based customization
- **Error Boundaries**: Comprehensive error handling at API and UI levels
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced with React

The application follows a clean architecture with separation of concerns, type safety throughout the stack, and modern development practices including hot reloading, ESLint configuration, and automated build processes.