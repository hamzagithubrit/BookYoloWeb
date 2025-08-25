# BookYolo - AI-Powered Airbnb Reality Check Tool

## 🎯 **Project Overview**

BookYolo is an AI-powered reality check tool for Airbnb listings. It analyzes 25 parameters from Airbnb listing data and guest reviews to generate a "Reality Score" and actionable insights, revealing potential red flags before booking.

**Platforms:**
- 🌐 **Web App** (React.js) - This repository
- 📱 **iPhone App** (React Native) - Separate repository

## 🚀 **Features Implemented**

### ✅ **Authentication System**
- **Supabase Auth Integration** - Email/password authentication
- **Protected Routes** - Secure access to authenticated pages
- **User Registration & Login** - Complete auth flow
- **Session Management** - Persistent login state
- **Logout Functionality** - Secure logout with state clearing

### ✅ **User Interface**
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern UI** - Clean, professional interface with Tailwind CSS
- **Navigation** - Header with authenticated/unauthenticated states
- **Loading States** - Proper loading indicators throughout the app

### ✅ **Core Pages**
- **Login Page** - Email/password authentication
- **Register Page** - User registration with validation
- **Account Page** - User profile, plan details, scan usage
- **Chat Interface** - Main scanning interface with URL input
- **History Page** - Scan history display (mock data)
- **Scan Page** - Alternative scanning interface

### ✅ **Technical Implementation**
- **TypeScript** - Full type safety
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Supabase Integration** - Database and authentication
- **Context API** - State management for authentication
- **Custom Hooks** - Reusable logic (useScan, useAuthContext)

## 🛠 **Tech Stack**

### **Frontend**
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router v6** - Routing
- **Lucide React** - Icons

### **Backend & Services**
- **Supabase** - Database, Authentication, Real-time
- **PostgreSQL** - Database (via Supabase)

### **Development Tools**
- **Vite** - Build tool
- **ESLint** - Code linting
- **PostCSS** - CSS processing

## 📁 **Project Structure**

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header
│   ├── Footer.tsx      # Footer component
│   ├── ProtectedRoute.tsx # Route protection
│   ├── ChatBubble.tsx  # Chat message component
│   ├── TypingDots.tsx  # Loading animation
│   └── LogoHeader.tsx  # Logo component
├── pages/              # Page components
│   ├── Login.tsx       # Authentication page
│   ├── Register.tsx    # Registration page
│   ├── Account.tsx     # User account page
│   ├── Chat.tsx        # Main chat interface
│   ├── Scan.tsx        # Scanning interface
│   └── History.tsx     # Scan history
├── context/            # React Context
│   └── AuthProvider.tsx # Authentication context
├── hooks/              # Custom hooks
│   └── useScan.ts      # Scan functionality
├── services/           # API services
│   └── api.ts          # Mock API functions
├── types/              # TypeScript types
│   └── index.ts        # Type definitions
├── mocks/              # Mock data
│   ├── freePlanResult.json
│   └── deepPlanResult.json
├── lib/                # External libraries
│   └── supabase.ts     # Supabase client
└── utils/              # Utility functions
    └── index.ts        # Helper functions
```

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 16+ 
- npm or yarn
- Supabase account

### **Installation**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BookYolo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_SUPABASE_URL=your_supabase_url
   REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase Database**
   - Run the SQL commands from `supabase-schema.sql` in your Supabase SQL Editor
   - Disable RLS temporarily for testing:
     ```sql
     ALTER TABLE users DISABLE ROW LEVEL SECURITY;
     ALTER TABLE scans DISABLE ROW LEVEL SECURITY;
     ```

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 **Configuration**

### **Supabase Setup**
1. Create a new Supabase project
2. Run the database schema from `supabase-schema.sql`
3. Configure authentication settings
4. Update environment variables with your project credentials

### **Environment Variables**
- `REACT_APP_SUPABASE_URL` - Your Supabase project URL
- `REACT_APP_SUPABASE_ANON_KEY` - Your Supabase anonymous key

## 📋 **Current Status**

### ✅ **Completed Features**
- [x] User authentication (login/register/logout)
- [x] Protected routes and navigation
- [x] User account management
- [x] Responsive UI design
- [x] Mock scan functionality
- [x] Database schema and Supabase integration
- [x] TypeScript implementation
- [x] Error handling and loading states

### 🔄 **In Progress**
- [ ] Real API integration (FastAPI backend)
- [ ] Actual scan functionality with BrightData
- [ ] AI analysis integration (OpenAI GPT)
- [ ] Stripe payment integration
- [ ] Email notifications

### 📋 **Pending Features**
- [ ] Real scan history from database
- [ ] Plan upgrade functionality
- [ ] Advanced analytics dashboard
- [ ] Push notifications
- [ ] Mobile app (React Native)
- [ ] Production deployment
- [ ] Performance optimization
- [ ] Unit and integration tests

## 🎯 **User Flow**

1. **Registration/Login** → User creates account or signs in
2. **Dashboard** → User sees their plan and scan usage
3. **Scan Airbnb URL** → User pastes Airbnb listing URL
4. **AI Analysis** → System analyzes listing and reviews
5. **Results Display** → User sees Reality Score and insights
6. **History** → User can view past scans
7. **Account Management** → User can upgrade plan, manage profile

## 🔒 **Security Features**

- **Row Level Security (RLS)** - Database-level security
- **Protected Routes** - Client-side route protection
- **Session Management** - Secure session handling
- **Input Validation** - Form validation and sanitization
- **Error Handling** - Graceful error handling

## 🚀 **Deployment**

### **Development**
```bash
npm start
```

### **Production Build**
```bash
npm run build
```

### **Testing**
```bash
npm test
```

## 📝 **API Integration Status**

Currently using mock data for development. Ready for integration with:
- **FastAPI Backend** - For scan processing
- **BrightData API** - For Airbnb data fetching
- **OpenAI API** - For AI analysis
- **Stripe API** - For payment processing

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 **License**

This project is proprietary software.

## 📞 **Support**

For support and questions, please contact the development team.

---

**Last Updated:** January 2025
**Version:** 1.0.0
**Status:** Development Phase 