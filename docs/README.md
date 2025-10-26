# 🧑‍💻 Development Setup Guide

## Quick Start

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd Travllr
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database URL and other settings.

4. **Set up database** (optional for development):
   ```bash
   # Generate migration files
   npm run db:generate
   
   # Run migrations
   npm run db:migrate
   
   # Seed with sample data
   npm run db:seed
   ```

5. **Start development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser**: http://localhost:5000

## Project Structure

```
Travllr/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/           # Utilities and constants
├── server/                # Express.js backend
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API routes
│   ├── storage.ts        # Data access layer
│   └── vite.ts           # Vite development setup
├── shared/               # Shared types and schemas
│   └── schema.ts         # Database schema and types
├── migrations/           # Database migration files
├── scripts/              # Utility scripts
├── docs/                 # Documentation
├── .github/workflows/    # CI/CD workflows
├── Dockerfile           # Docker configuration
└── package.json         # Dependencies and scripts
```

## Available Scripts

### Development
- `npm run dev` - Start development server with hot reload
- `npm run preview` - Preview production build locally

### Building
- `npm run build` - Build for production
- `npm run build:production` - Build with production environment
- `npm run build:staging` - Build with staging environment

### Code Quality
- `npm run type-check` - Run TypeScript type checking
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically

### Database
- `npm run db:generate` - Generate migration files from schema changes
- `npm run db:migrate` - Run pending migrations
- `npm run db:studio` - Open Drizzle Studio for database management
- `npm run db:seed` - Seed database with sample data

### Docker
- `npm run docker:build` - Build Docker image
- `npm run docker:run` - Run Docker container

### Testing
- `npm run test` - Run tests (to be implemented)
- `npm run test:unit` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - Component library
- **React Query** - Server state management
- **Wouter** - Lightweight routing
- **Leaflet** - Interactive maps

### Backend
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Drizzle ORM** - Type-safe database access
- **PostgreSQL** - Database
- **Zod** - Schema validation
- **Session middleware** - Authentication

### Development
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **GitHub Actions** - CI/CD
- **Docker** - Containerization

## Environment Variables

### Required
- `DATABASE_URL` - PostgreSQL connection string
- `NODE_ENV` - Environment (development/staging/production)

### Optional
- `PORT` - Server port (default: 5000)
- `SESSION_SECRET` - Session encryption key
- `CORS_ORIGIN` - Allowed CORS origins
- `RATE_LIMIT_WINDOW_MS` - Rate limiting window
- `RATE_LIMIT_MAX_REQUESTS` - Max requests per window

## Database Schema

The application uses PostgreSQL with Drizzle ORM. Main entities:

- **destinations** - Travel destinations
- **flights** - Flight information
- **hotels** - Hotel listings
- **activities** - Activities and attractions
- **itineraries** - User-created itineraries
- **users** - User accounts (future feature)

## API Endpoints

### Destinations
- `GET /api/destinations` - List all destinations
- `GET /api/destinations/:id` - Get destination details
- `POST /api/destinations` - Create destination

### Flights
- `GET /api/flights` - Search flights (query: from, to)
- `GET /api/flights/:id` - Get flight details
- `POST /api/flights` - Create flight

### Hotels
- `GET /api/hotels` - Search hotels (query: city)
- `GET /api/hotels/:id` - Get hotel details
- `POST /api/hotels` - Create hotel

### Activities
- `GET /api/activities` - List activities (query: destinationId)
- `GET /api/activities/:id` - Get activity details
- `POST /api/activities` - Create activity

### Itineraries
- `GET /api/itineraries` - List itineraries (query: userId)
- `GET /api/itineraries/:id` - Get itinerary details
- `POST /api/itineraries` - Create itinerary
- `PUT /api/itineraries/:id` - Update itinerary
- `DELETE /api/itineraries/:id` - Delete itinerary

## Contributing

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** changes: `git commit -m 'Add amazing feature'`
4. **Push** to branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

### Code Style
- Use TypeScript for all new code
- Follow existing naming conventions
- Add proper type annotations
- Write descriptive commit messages
- Test your changes locally

### Pull Request Process
1. Ensure CI passes (type check, lint, build)
2. Update documentation if needed
3. Add tests for new features
4. Request review from maintainers

## Troubleshooting

### Common Issues

1. **Port already in use**:
   ```bash
   # Kill process on port 5000
   npx kill-port 5000
   ```

2. **Database connection errors**:
   - Check DATABASE_URL format
   - Ensure PostgreSQL is running
   - Verify credentials

3. **Build failures**:
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version (requires Node 20+)
   - Verify TypeScript configuration

4. **Import errors**:
   - Check path aliases in tsconfig.json
   - Verify file extensions (.ts, .tsx)
   - Check case sensitivity

### Getting Help

1. Check existing GitHub issues
2. Review error logs carefully
3. Verify environment setup
4. Test in fresh environment
5. Create detailed issue with reproduction steps

## Performance Tips

### Development
- Use React DevTools for component debugging
- Enable Vite HMR for faster development
- Use TypeScript strict mode
- Profile with browser dev tools

### Production
- Enable gzip compression
- Use CDN for static assets
- Optimize images and assets
- Monitor with application performance monitoring

## Security Considerations

- Never commit environment variables
- Use HTTPS in production
- Validate all user inputs
- Implement rate limiting
- Keep dependencies updated
- Use secure session configuration
