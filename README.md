
# National Parks ELO Rating System

A full-stack web application that implements an ELO rating system for U.S. National Parks. Users vote on head-to-head matchups between parks, and the application calculates ELO ratings based on these votes.

![National Parks ELO Rating System](https://img.shields.io/badge/Status-Active-green) ![React](https://img.shields.io/badge/React-TypeScript-blue) ![Express](https://img.shields.io/badge/Express-Node.js-green)

## Features

- **Interactive Voting**: Head-to-head matchups between national parks
- **ELO Rating System**: Dynamic rankings with K-factor of 32
- **Real-time Rankings**: Live table with change indicators
- **Statistics Dashboard**: Vote counts and averages
- **Complete Park Database**: All 63 US National Parks with authentic data
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **shadcn/ui** components built on Radix UI
- **Tailwind CSS** for styling
- **TanStack Query** for server state management
- **Wouter** for client-side routing
- **React Hook Form** with Zod validation

### Backend
- **Express.js** with TypeScript
- **Drizzle ORM** for type-safe database operations
- **PostgreSQL** (Neon serverless)
- **Zod** for request validation
- **Custom ELO algorithm** implementation

## Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL database (or use the included in-memory storage for development)

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5000` to view the application.

### Database Setup (Optional)

The application includes an in-memory storage system for development. To use PostgreSQL:

1. Set up a Neon database or local PostgreSQL instance
2. Configure your database connection in the environment variables
3. Run migrations using Drizzle Kit

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Application pages
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utilities and configurations
├── server/                 # Express backend
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   └── storage.ts         # Data storage layer
├── shared/                # Shared types and schemas
└── drizzle.config.ts      # Database configuration
```

## API Endpoints

- `GET /api/parks` - Get all parks with current rankings
- `GET /api/matchup` - Get a random park matchup for voting
- `POST /api/vote` - Submit a vote for a park matchup
- `GET /api/stats` - Get voting statistics

## How ELO Rating Works

The application uses a standard ELO rating system with:
- **Starting Rating**: 1500 for all parks
- **K-factor**: 32 (determines rating change magnitude)
- **Expected Score**: Calculated based on rating difference
- **Rating Update**: Based on actual vs expected results

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Run database migrations

### Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Deployment

This application is designed to run on Replit with automatic deployment:

1. The app builds automatically when deployed
2. Uses port 5000 which forwards to 80/443 in production
3. Supports autoscaling deployment target

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- National Park data sourced from Wikipedia
- Built with modern web technologies and best practices
- Inspired by the need to rank America's beautiful national parks
