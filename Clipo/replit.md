# Clipo - Web3 Content Marketplace

## Overview

Clipo is a Web3-styled marketplace platform connecting video content creators ("clippers") with brands. The application enables clippers to showcase their portfolios, receive reviews from brands, and manage their professional profiles. Brands can browse clippers, view their work, and leave reviews.

The stack uses React with TypeScript on the frontend, Express.js on the backend, PostgreSQL for data persistence, and Drizzle ORM for database operations. Authentication is handled through Replit's OpenID Connect integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, bundled via Vite
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state caching and synchronization
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom dark theme (Web3 aesthetic with purple/cyan gradients)
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **Animations**: Framer Motion for page transitions

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **API Pattern**: RESTful endpoints defined in `server/routes.ts`
- **Type Safety**: Shared route definitions in `shared/routes.ts` with Zod schemas for request/response validation
- **Database Access**: Drizzle ORM with PostgreSQL dialect
- **Session Management**: express-session with connect-pg-simple for PostgreSQL session storage

### Data Layer
- **ORM**: Drizzle ORM with schema defined in `shared/schema.ts`
- **Database**: PostgreSQL (connection via DATABASE_URL environment variable)
- **Migrations**: Drizzle Kit for schema migrations (`drizzle-kit push`)
- **Core Tables**:
  - `users` - Authentication users (managed by Replit Auth)
  - `sessions` - Session storage for authentication
  - `profiles` - User profiles with role (clipper/brand), bio, social handles
  - `portfolio_items` - Video portfolio entries for clippers
  - `reviews` - Brand reviews of clippers with ratings

### Authentication
- **Provider**: Replit OpenID Connect (OIDC)
- **Flow**: OAuth2 authorization code flow via passport.js
- **Session**: Server-side sessions stored in PostgreSQL
- **Integration**: Located in `server/replit_integrations/auth/`

### Project Structure
```
client/           # Frontend React application
  src/
    components/   # React components (Layout, UI primitives)
    hooks/        # Custom React hooks for data fetching
    pages/        # Page components (Dashboard, Portfolio, etc.)
    lib/          # Utilities (queryClient, utils)
server/           # Backend Express application
  routes.ts       # API route definitions
  storage.ts      # Database access layer
  db.ts           # Database connection
  replit_integrations/auth/  # Replit Auth integration
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schema
  routes.ts       # API contract definitions with Zod
  models/auth.ts  # Auth-related schema (users, sessions)
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection string from `DATABASE_URL` environment variable
- **Drizzle ORM**: Database toolkit for type-safe queries and migrations

### Authentication
- **Replit Auth (OIDC)**: OpenID Connect provider for user authentication
- **Required env vars**: `ISSUER_URL`, `REPL_ID`, `SESSION_SECRET`, `DATABASE_URL`

### Frontend Libraries
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Accessible UI primitives (dialog, dropdown, tabs, etc.)
- **framer-motion**: Animation library
- **wouter**: Client-side routing
- **react-hook-form + zod**: Form handling and validation

### Build Tools
- **Vite**: Frontend bundler with HMR
- **esbuild**: Server-side bundling for production
- **TypeScript**: Type checking across the entire codebase