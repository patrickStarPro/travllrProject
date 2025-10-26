# 🌍 Travllr - Travel Planning Made Easy

A comprehensive travel planning application built with React, TypeScript, and Express.js. Plan your perfect trip with destinations, flights, hotels, and activities all in one place.

![Travllr Screenshot](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=Travllr+Travel+Planning+App)

## ✨ Features

- 🗺️ **Destination Explorer** - Browse beautiful travel destinations worldwide
- ✈️ **Flight Search** - Find and compare flights between cities
- 🏨 **Hotel Booking** - Discover hotels with ratings and amenities
- 🎯 **Activity Planning** - Explore activities and attractions
- 📅 **Itinerary Builder** - Create detailed day-by-day travel plans
- 🗃️ **Saved Itineraries** - Save and manage your travel plans
- 📱 **Responsive Design** - Works perfectly on all devices
- 🌍 **Interactive Maps** - Visualize destinations with Leaflet maps

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ 
- PostgreSQL (optional for development)
- Git

### Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/travllr.git
   cd travllr
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**: http://localhost:5000

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for lightning-fast builds
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **React Query** for server state
- **Leaflet** for interactive maps
- **Wouter** for routing

### Backend
- **Express.js** with TypeScript
- **Drizzle ORM** for database access
- **PostgreSQL** database
- **Zod** for validation
- **Session-based** authentication

### DevOps
- **Docker** containerization
- **GitHub Actions** CI/CD
- **ESLint & TypeScript** for code quality
- Multi-stage builds for production

## 📖 Documentation

- [🚀 Deployment Guide](./docs/DEPLOYMENT.md) - Deploy to Railway, Render, Vercel, and more
- [🧑‍💻 Development Setup](./docs/README.md) - Complete development guide
- [🏗️ Architecture Overview](./docs/ARCHITECTURE.md) - System design and structure
- [🔌 API Documentation](./docs/API.md) - REST API reference

## 🌐 Free Deployment Options

Deploy Travllr for **FREE** on these platforms:

### 🚄 Railway (Recommended)
- $5 free credits monthly
- One-click PostgreSQL
- Auto-deploy from Git
- Custom domains

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/your-template)

### 🎨 Render
- Free static hosting
- PostgreSQL available
- Auto-deploy from Git
- SSL certificates

### ⚡ Vercel
- Excellent for frontend
- Serverless functions
- Edge network
- GitHub integration

### 🌊 Netlify
- Static site hosting
- Serverless functions
- Forms and identity
- Branch previews

[📖 Complete Deployment Guide](./docs/DEPLOYMENT.md)

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run type-check   # TypeScript checking
npm run lint         # Run ESLint
npm run lint:fix     # Fix linting issues

# Database
npm run db:generate  # Generate migrations
npm run db:migrate   # Run migrations
npm run db:seed      # Seed sample data
npm run db:studio    # Open database studio

# Docker
npm run docker:build # Build Docker image
npm run docker:run   # Run container

# Testing
npm run test         # Run tests
```

## 🏗️ Project Structure

```
travllr/
├── client/           # React frontend
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom hooks
│   │   └── lib/         # Utilities
├── server/           # Express backend
│   ├── index.ts      # Server entry
│   ├── routes.ts     # API routes
│   └── storage.ts    # Data layer
├── shared/           # Shared types
├── migrations/       # Database migrations
├── scripts/          # Utility scripts
├── docs/            # Documentation
└── .github/         # CI/CD workflows
```

## 🌟 Key Features

### Destination Management
- Browse curated travel destinations
- Interactive maps with location details
- High-quality destination imagery
- Country and region filtering

### Flight Search
- Search flights by departure/arrival cities
- Flight details with airlines and duration
- Price comparison and filtering
- Real-time availability (mock data)

### Hotel Discovery
- Search hotels by city
- Star ratings and guest reviews
- Amenity filtering and comparison
- Price range selection

### Activity Planning
- Destination-specific activities
- Duration and pricing information
- Category-based filtering
- User reviews and ratings

### Itinerary Builder
- Drag-and-drop interface
- Day-by-day planning
- Cost calculation
- Save and share itineraries

## 🚀 CI/CD Pipeline

Automated workflows for:

- ✅ **Code Quality** - TypeScript, ESLint, formatting
- 🧪 **Testing** - Unit and integration tests
- 🏗️ **Building** - Production-ready builds
- 🐳 **Docker** - Multi-architecture container images
- 🚀 **Deployment** - Auto-deploy to staging/production
- 📊 **Monitoring** - Health checks and notifications

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Unsplash](https://unsplash.com/) for stunning destination photography
- [Leaflet](https://leafletjs.com/) for interactive mapping
- [Lucide](https://lucide.dev/) for the icon set

## 📞 Support

- 📧 Email: support@travllr.com
- 💬 Discord: [Join our community](https://discord.gg/travllr)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/travllr/issues)
- 📚 Docs: [Documentation Site](https://docs.travllr.com)

---

Made with ❤️ by the Travllr team
