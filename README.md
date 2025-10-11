# Bunker - Hostel Booking Platform

A modern, full-stack hostel booking platform built with React, TypeScript, and Node.js. Features a recommendation system, advanced filtering, and a beautiful UI.

## 🏗️ Architecture

The project is organized into a modular structure with separate frontend and backend directories:

```
bunker/
├── frontend/          # React + TypeScript frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utility functions
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
├── backend/           # Node.js + Express backend
│   ├── src/
│   │   ├── controllers/    # Route handlers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   └── server.js       # Server setup
│   ├── .env               # Environment variables
│   └── package.json       # Backend dependencies
└── README.md         # This file
```

## ✨ Features

### Frontend
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- **Component Library**: Shadcn/UI components for consistent design
- **Responsive Design**: Works perfectly on all device sizes
- **Real-time Filtering**: Advanced hostel filtering system
- **Recommendation System**: AI-powered hostel recommendations
- **Smooth Animations**: Framer Motion animations
- **Loading States**: Skeleton loaders for better UX

### Backend
- **RESTful API**: Clean API endpoints
- **MongoDB Integration**: NoSQL database with Mongoose
- **Authentication**: JWT-based user authentication
- **Recommendation Engine**: Content-based filtering algorithm
- **Security**: Helmet, CORS, and rate limiting
- **Error Handling**: Comprehensive error handling
- **Mock Data Fallback**: Demo data when DB is unavailable

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or MongoDB Atlas)

### 1. Clone and Setup

```bash
git clone <your-repo-url>
cd bunker
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB connection string
npm install
npm run dev
```

**Environment Variables:**
```env
PORT=5000
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/bunker
JWT_SECRET=your-super-secret-jwt-key
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:8080`

## 📁 Project Structure Details

### Frontend (`/frontend`)

```
src/
├── components/           # Reusable components
│   ├── ui/              # Shadcn/UI components
│   ├── Header.tsx       # Navigation header
│   ├── HeroSection.tsx  # Landing page hero
│   ├── HostelCard.tsx   # Individual hostel display
│   ├── HostelGrid.tsx   # Grid of hostels
│   ├── Recommendations.tsx # Recommendation system
│   ├── RecommendationFilters.tsx # Filter controls
│   └── ReviewsSection.tsx # User reviews
├── pages/               # Page components
│   ├── Index.tsx        # Home page
│   ├── BecomeHost.tsx   # Host registration
│   ├── SignIn.tsx       # User login
│   ├── SignUp.tsx       # User registration
│   └── HostelDetail.tsx # Individual hostel page
├── hooks/               # Custom React hooks
├── lib/                 # Utilities and configs
└── main.tsx            # App entry point
```

### Backend (`/backend/src`)

```
controllers/             # Route handlers
├── recommendationController.js # Recommendation logic
├── authController.js    # Authentication logic
└── hostelController.js  # Hostel CRUD operations

models/                  # Database schemas
├── hostelModel.js       # Hostel schema
└── User.js             # User schema

routes/                  # API routes
├── recommendationRoutes.js # /api/recommendations
├── authRoutes.js        # /api/auth
└── hostelRoutes.js      # /api/hostels

server.js               # Main server file
```

## 🔧 API Endpoints

### Recommendations
- `GET /api/recommendations` - Get personalized hostel recommendations
  - Query params: `location`, `amenities`, `maxPrice`

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login

### Hostels
- `GET /api/hostels` - Get all hostels
- `POST /api/hostels` - Create new hostel

## 🎨 UI Components

### Recommendation System
The recommendation system uses a content-based filtering algorithm that considers:
- **Location matching**: Prioritizes hostels in specified locations
- **Amenity matching**: Scores based on requested amenities
- **Price optimization**: Favors hostels under budget
- **Rating weight**: Higher rated hostels get priority
- **Availability bonus**: Hostels with more beds get slight preference

### Filter System
Users can filter recommendations by:
- **Location**: Search by city or area
- **Price Range**: Set maximum price per night
- **Amenities**: Multi-select from available amenities
- **Real-time Updates**: Filters update results instantly

## 🔒 Security Features

- **CORS Protection**: Configured for frontend origin
- **Rate Limiting**: Prevents API abuse
- **Helmet Security**: Sets secure HTTP headers
- **Input Validation**: Joi schema validation
- **Error Sanitization**: Prevents information leakage

## 📱 Responsive Design

The application is fully responsive with:
- Mobile-first approach
- Tablet optimizations
- Desktop enhancements
- Touch-friendly interactions

## 🧪 Development

### Available Scripts

**Frontend:**
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

**Backend:**
```bash
npm run dev      # Start development server with nodemon
npm run start    # Start production server
```

### Mock Data
When the database is unavailable, the system automatically falls back to mock data for demonstration purposes.

## 🚀 Deployment

### Frontend
The frontend is built with Vite and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

### Backend
The backend can be deployed to:
- Heroku
- DigitalOcean
- AWS EC2
- Railway
- Render

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please contact the development team or create an issue in the repository.

---

**Made with ❤️ for travelers worldwide**
