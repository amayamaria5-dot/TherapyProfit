# MindWell - Counselling Session Platform

## Overview

MindWell is a healthcare/wellness platform that provides professional counselling services through two pathways: AI-powered instant counselling sessions and scheduled sessions with licensed human therapists. The platform emphasizes trust, privacy, and accessibility, offering users flexible mental health support options with transparent pricing.

**Key Features:**
- Dual counselling pathways (AI and human therapists)
- Real-time chat interface for AI counselling sessions
- Booking system for human therapist appointments
- Payment processing via Stripe
- Session history tracking
- Professional counsellor profiles with ratings and specialties
- Responsive design with dark mode support

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling:**
- React 18 with TypeScript in strict mode
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight React Router alternative)
- TanStack Query (React Query) for server state management and data fetching

**UI Component System:**
- Shadcn/ui component library (New York style variant)
- Radix UI primitives for accessible, unstyled components
- Tailwind CSS for styling with custom design tokens
- Class Variance Authority (CVA) for component variants
- Custom design system based on healthcare/wellness aesthetics (inspired by BetterHelp, Headspace)

**Styling Strategy:**
- CSS variables for theming with light/dark mode support
- HSL color system with opacity modifiers
- Design tokens defined in `index.css` with healthcare-friendly color palette
- Calming blues, teals, and purples for trust and professionalism
- Custom fonts: Inter for body text, Outfit for headings

**State Management:**
- Local component state with React hooks
- TanStack Query for API data caching and synchronization
- No global state management library (Redux/Zustand) - relies on React Query's cache

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and API routes
- Node.js runtime with ESM module system
- TypeScript for type safety across the stack

**API Design:**
- RESTful API endpoints under `/api` prefix
- JSON request/response format
- Express middleware for request logging and error handling

**Key API Endpoints:**
- `GET /api/counsellors` - Fetch all available counsellors
- `GET /api/counsellors/:id` - Fetch single counsellor details
- `POST /api/sessions` - Create new counselling session
- `GET /api/sessions` - Retrieve session history
- `POST /api/chat` - Send chat message and receive AI response
- `POST /api/create-payment-intent` - Initialize Stripe payment

**Development Environment:**
- Vite dev server with HMR for frontend
- Express middleware mode for Vite during development
- Replit-specific plugins for error overlays and dev tooling

### Data Storage Solutions

**Current Implementation:**
- In-memory storage using Map data structures (`MemStorage` class)
- Serves as temporary data layer for development/prototyping
- Pre-seeded with counsellor data

**Database Schema (Drizzle ORM):**
- PostgreSQL dialect configured via Drizzle Kit
- Schema defined in `shared/schema.ts` for type sharing between client/server

**Data Models:**
- **Users:** Authentication and user management (username/password)
- **Counsellors:** Professional profiles with specialties, ratings, availability, pricing
- **Sessions:** Counselling sessions with type (AI/human), status, scheduling, messages history

**Migration Strategy:**
- Drizzle migrations stored in `/migrations` directory
- Schema changes managed via `drizzle-kit push` command
- Ready for PostgreSQL deployment (Neon Database configured)

### Authentication and Authorization

**Current State:**
- User schema defined but authentication not fully implemented
- Session storage prepared for future session management
- Express session support configured with `connect-pg-simple` for PostgreSQL-backed sessions

**Planned Approach:**
- Cookie-based session authentication
- Credentials included in API requests via `credentials: "include"`
- Unauthorized (401) handling implemented in query client

### External Dependencies

**Third-Party Services:**

1. **OpenAI API (GPT-5)**
   - AI counsellor chat completions
   - System prompt configures therapeutic personality and techniques (CBT, mindfulness)
   - 500 token max completion limit for responses
   - Error handling for invalid/missing API keys

2. **Stripe Payment Processing**
   - React Stripe.js for payment UI components
   - Stripe Elements for secure card input
   - Payment Intent API for transaction processing
   - Environment variables: `STRIPE_SECRET_KEY`, `VITE_STRIPE_PUBLIC_KEY`

3. **Neon Database (PostgreSQL)**
   - Serverless PostgreSQL via `@neondatabase/serverless`
   - Connection via `DATABASE_URL` environment variable
   - Drizzle ORM as the query builder and type generator

**Development Tools:**
- Replit-specific Vite plugins for enhanced development experience
- ESBuild for production server bundling
- PostCSS with Autoprefixer for CSS processing

**Asset Management:**
- Stock images stored in `/attached_assets/stock_images/`
- Vite alias `@assets` for easy asset imports
- Image optimization handled by Vite during build

**Form Validation:**
- React Hook Form for form state management
- Zod for schema validation
- `@hookform/resolvers` for Zod integration with React Hook Form
- Drizzle-Zod integration for automatic schema generation from database models

**Design System:**
- Custom design guidelines in `design_guidelines.md`
- Reference-based design (healthcare/wellness apps)
- Accessibility-first component architecture via Radix UI
- Consistent spacing system using Tailwind's spacing scale (4, 6, 8, 12, 16, 20, 24)