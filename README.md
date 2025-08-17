
# National Parks ELO Rating System

A complete full-stack web application that implements an ELO rating system for U.S. National Parks. Users vote on head-to-head matchups between parks, and the application calculates ELO ratings based on these votes. The app features a React frontend with shadcn/ui components, an Express.js backend, and uses an in-memory storage system with all 63 US National Parks pre-loaded.

![National Parks ELO Rating System](https://img.shields.io/badge/Status-Active-green) ![React](https://img.shields.io/badge/React-TypeScript-blue) ![Express](https://img.shields.io/badge/Express-Node.js-green)

## Features

- **Interactive Voting Interface**: Head-to-head park matchups following wireframe specifications
- **ELO Rating System**: Dynamic rankings with K-factor of 32 for responsive rating changes
- **Real-time Rankings Table**: Live rankings with change indicators showing rating movements
- **Statistics Dashboard**: Comprehensive vote counts and rating averages
- **Complete Park Database**: All 63 US National Parks with authentic data from Wikipedia
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Type-Safe Architecture**: Full TypeScript implementation across frontend and backend

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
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

## Tech Stack

### Frontend Dependencies
- **React 18** with TypeScript and Vite
- **shadcn/ui** with Radix UI primitives
- **Tailwind CSS** with custom animations
- **TanStack Query** for server state management
- **Wouter** for client-side routing
- **React Hook Form** with Zod validation
- **Lucide React** for iconography
- **Framer Motion** for animations

### Backend Dependencies
- **Express.js** with TypeScript
- **Drizzle ORM** with PostgreSQL support
- **Neon Database** serverless driver
- **Zod** for schema validation
- **Express Session** with memory store

### Development Tools
- **Vite** with React plugin and HMR
- **ESBuild** for server bundling
- **TypeScript** for static type checking
- **Drizzle Kit** for database migrations
- **Replit Integration** with development tools

## Getting Started

### Prerequisites
- Node.js 20+
- This project is optimized for Replit development environment

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   The application runs on port 5000 and will be accessible through Replit's webview.

### Database Setup

The application includes an in-memory storage system with all 63 US National Parks pre-loaded for immediate development. For production deployment:

1. The app is configured for Neon serverless PostgreSQL
2. Database migrations are handled via Drizzle Kit
3. All park data is automatically seeded

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components including shadcn/ui
│   │   │   ├── ui/         # Reusable UI components
│   │   │   ├── park-card.tsx
│   │   │   ├── rankings-table.tsx
│   │   │   └── stats-section.tsx
│   │   ├── pages/          # Application pages
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utilities and configurations
├── server/                 # Express backend
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes implementation
│   ├── storage.ts         # Data storage layer
│   └── vite.ts            # Vite integration
├── shared/                # Shared types and schemas
│   └── schema.ts          # Zod schemas for validation
├── drizzle.config.ts      # Database configuration
└── vite.config.ts         # Vite configuration with aliases
```

## API Endpoints

- `GET /api/parks` - Get all parks with current rankings and ELO ratings
- `GET /api/matchup` - Get a random park matchup for voting
- `POST /api/vote` - Submit a vote for a park matchup with ELO calculation
- `GET /api/stats` - Get comprehensive voting statistics

## How ELO Rating Works

The application implements a standard ELO rating system:
- **Starting Rating**: 1500 for all parks
- **K-factor**: 32 (determines rating change magnitude)
- **Expected Score**: Calculated based on rating difference between parks
- **Rating Update**: Updates both winner and loser ratings based on actual vs expected results
- **Change Tracking**: Displays rating changes in real-time on the rankings table

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production deployment
- `npm run start` - Start production server
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Run database migrations

### Development Environment

This project uses a monorepo structure with:
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **Hot Reload**: Vite HMR for frontend, tsx for backend
- **Type Safety**: Shared schemas and types between client and server
- **Replit Integration**: Optimized for Replit development environment

## Deployment

This application is designed for deployment on Replit:

1. **Automatic Building**: The app builds automatically when deployed
2. **Port Configuration**: Uses port 5000 which forwards to 80/443 in production
3. **Autoscaling**: Supports Replit's autoscaling deployment target
4. **Environment Variables**: Configured for Replit's environment management

## Recent Updates

**August 17, 2025**: Successfully implemented complete voting application with:
- Interactive park matchup voting interface following provided wireframe
- ELO rating system with K-factor of 32 for dynamic rankings
- Real-time rankings table with change indicators  
- Statistics dashboard showing vote counts and averages
- All 63 US National Parks with authentic data from Wikipedia
- Responsive design matching wireframe specifications

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- National Park data sourced from Wikipedia with authentic information
- Built with modern web technologies and TypeScript best practices
- Inspired by the need to rank America's beautiful national parks
- Optimized for Replit development and deployment environment
