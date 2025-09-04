# Splitwise - Modern Expense Tracker & Bill Splitting App

A beautiful, modern expense tracking application with bill splitting functionality, built with React, TypeScript, Tailwind CSS, Clerk authentication, and Supabase database.

## 🚀 Features

### Core Functionality
- **Dashboard**: Overview of expenses, balances, and recent activity
- **Expense Management**: Add, edit, delete expenses with categories
- **Bill Splitting**: Split expenses equally or by custom amounts
- **Friend Management**: Add and manage friends for expense sharing
- **Balance Tracking**: Clear visualization of who owes whom
- **Settlement System**: Mark debts as paid and track settlement history
- **Categories**: Predefined expense categories with beautiful icons

### Modern UI/UX
- **Fintech-Inspired Design**: Clean, professional interface inspired by modern banking apps
- **Dark/Light Mode**: Seamless theme switching with system preference detection
- **Mobile-First**: Fully responsive design optimized for mobile devices
- **Smooth Animations**: Micro-interactions and hover effects throughout
- **Glassmorphism**: Modern backdrop blur effects and semi-transparent elements

### Technical Features
- **Authentication**: Secure user authentication with Clerk
- **Database**: Persistent data storage with Supabase PostgreSQL
- **Real-time**: Live data synchronization across devices
- **Type Safety**: Full TypeScript implementation
- **Performance**: Optimized loading states and error handling

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: Clerk
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Routing**: React Router
- **Build Tool**: Vite

## 📱 Mobile-Optimized

This app is designed as a mobile-first experience with:
- Touch-friendly interface elements
- Optimized navigation for mobile devices
- Responsive design that works on all screen sizes
- Fast loading and smooth performance on mobile

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Clerk account for authentication
- Supabase account for database

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### Database Setup
1. Create a new Supabase project
2. Run the migration file `supabase/migrations/001_initial_schema.sql` in your Supabase SQL editor
3. This will create all necessary tables with proper Row Level Security policies

### Clerk Setup
1. Create a new Clerk application
2. Configure authentication methods (email/password recommended)
3. Set up redirect URLs for your domain
4. **CRITICAL: Configure JWT Template for Supabase**
   - In your Clerk Dashboard, navigate to "JWT Templates" (found under "Configure" or "API Keys")
   - Click "New template" and select "Supabase" as the template type
   - Name the template "supabase" (this name is important)
   - The template should automatically include the required claims:
     - `sub` (subject/user ID)
     - `exp` (expiration time)
     - `iat` (issued at time)
   - Save the template
   - **Without this step, the app will fail to load user data from Supabase**
5. Copy your publishable key to the environment variables

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🏗️ Database Schema

### Tables
- **expenses**: Store expense records with splitting information
- **friends**: Manage user's friend list
- **settlements**: Track balance settlements between users

### Security
- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Authenticated access required for all operations

## 🎨 Design Philosophy

The app follows modern fintech design principles:
- **Minimalism**: Clean, uncluttered interface
- **Hierarchy**: Clear visual hierarchy with proper typography
- **Consistency**: Consistent spacing, colors, and interactions
- **Accessibility**: Proper contrast ratios and keyboard navigation
- **Performance**: Smooth animations and fast loading

## 📊 Key Features Explained

### Expense Splitting
- **Equal Split**: Automatically divide expenses equally among selected friends
- **Custom Split**: Manually specify amounts for each person
- **Flexible Participants**: Choose who participated in each expense

### Balance Calculation
- Real-time balance calculation based on expenses and settlements
- Clear visualization of who owes money and who is owed
- Net balance calculation for overall financial position

### Settlement System
- Mark balances as settled with confirmation
- Automatic expense status updates when settled
- Settlement history tracking

## 🔒 Security & Privacy

- **Authentication**: Secure user authentication with Clerk
- **Data Isolation**: Each user can only access their own data
- **Encryption**: All data transmitted over HTTPS
- **Privacy**: No sharing of personal data between users

## 🚀 Deployment

The app is ready for deployment on platforms like:
- Vercel (recommended for React apps)
- Netlify
- Railway
- Any platform supporting Node.js applications

Make sure to set up environment variables in your deployment platform.

## 📱 Progressive Web App

The app is designed to work as a PWA (Progressive Web App) and can be installed on mobile devices for a native app-like experience.

## 🤝 Contributing

This is a production-ready expense tracking application. Feel free to fork and customize for your needs.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.