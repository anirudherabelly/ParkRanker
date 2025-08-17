# National Parks ELO Rating System

## Overview

This is a complete full-stack web application that implements an ELO rating system for U.S. National Parks. Users vote on head-to-head matchups between parks, and the application calculates ELO ratings based on these votes. The app features a React frontend with shadcn/ui components, an Express.js backend, and uses an in-memory storage system with all 63 US National Parks pre-loaded.

## Recent Changes

**August 17, 2025**: Successfully implemented complete voting application with:
- Interactive park matchup voting interface following provided wireframe
- ELO rating system with K-factor of 32 for dynamic rankings
- Real-time rankings table with change indicators  
- Statistics dashboard showing vote counts and averages
- All 63 US National Parks with authentic data from Wikipedia
- Responsive design matching wireframe specifications

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints for parks, matchups, voting, and statistics
- **Data Validation**: Zod schemas for request validation
- **ELO Calculation**: Custom implementation of ELO rating algorithm with K-factor of 32
- **Error Handling**: Centralized error handling middleware
- **Development**: Hot reload with tsx and Vite integration

### Data Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon serverless)
- **Schema**: Two main tables - parks and votes with proper foreign key relationships
- **Migrations**: Drizzle Kit for schema migrations and database management
- **Storage Interface**: Abstract storage interface with in-memory implementation for development

### Development Environment
- **Monorepo Structure**: Shared schema and types between client and server
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **Development Tools**: ESBuild for server bundling, TypeScript for type checking
- **Hot Reload**: Vite HMR for frontend, tsx for backend development

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **@neondatabase/serverless**: Database connection driver optimized for serverless environments

### UI and Styling
- **Radix UI**: Comprehensive primitive components for accessible UI
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: For managing component variants
- **Embla Carousel**: For carousel/slider components

### Development and Build Tools
- **Vite**: Frontend build tool and development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking across the entire codebase
- **Drizzle Kit**: Database migration and introspection tools

### Data Management
- **TanStack Query**: Server state management and caching
- **Zod**: Schema validation for type-safe data handling
- **React Hook Form**: Form state management and validation
- **Date-fns**: Date manipulation utilities

### Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Code navigation tools for Replit environment