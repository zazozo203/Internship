# FixLink - Connecting You to Trusted Local Experts

A full-featured web application connecting users with verified local service providers including electricians, plumbers, cleaners, tutors, and tailors.

## Features

### User Features
- User authentication (signup/login) with Supabase
- Browse service providers by category
- Advanced search by name, category, or location
- View detailed provider profiles with ratings and reviews
- Book services with preferred dates and notes
- User dashboard to track booking history
- Dark mode support

### Admin Features
- Separate admin dashboard with role-based access
- Overview statistics (users, providers, bookings)
- Full CRUD operations for providers
- Manage bookings (approve, cancel, complete)
- Verify providers

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router v6
- **State Management**: React Context API
- **Animations**: Framer Motion
- **Notifications**: React Toastify
- **Authentication & Database**: Supabase
- **Deployment**: Vercel/Netlify ready

## Database Schema

The application uses the following Supabase tables:

- **profiles**: Extended user profiles with role (user/admin)
- **providers**: Service provider information
- **bookings**: Service bookings between users and providers
- **reviews**: Customer reviews for providers
