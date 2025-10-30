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

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account and project

### 1. Clone and Install

```bash
# Install dependencies
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. The database schema has already been created via migration
3. Get your project credentials:
   - Go to Project Settings > API
   - Copy your **Project URL** and **anon public key**

### 3. Configure Environment Variables

The `.env` file should already contain your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Locally

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Create an Admin Account

To access the admin dashboard:

1. Sign up for a new account through the app
2. In your Supabase dashboard, go to Table Editor > profiles
3. Find your user and change the `role` field from `'user'` to `'admin'`
4. Log out and log back in to see the admin features

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── ProtectedRoute.tsx
│   │   ├── ProviderCard.tsx
│   │   └── CategoryCard.tsx
│   └── layout/          # Layout components
│       ├── Navbar.tsx
│       └── Sidebar.tsx
├── contexts/            # React contexts
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
├── lib/                 # Utilities and config
│   └── supabaseClient.ts
├── pages/               # Page components
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   ├── ProviderProfile.tsx
│   ├── Dashboard.tsx
│   └── Admin.tsx
├── types/               # TypeScript types
│   └── index.ts
├── App.tsx              # Main app component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com) and import your repository
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com) and create a new site
3. Connect your repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Add environment variables in Site Settings > Environment Variables
6. Deploy

## Key Routes

- `/` - Home page with provider listings
- `/login` - User login
- `/signup` - User registration
- `/provider/:id` - Provider profile page
- `/dashboard` - User dashboard (protected)
- `/admin` - Admin dashboard (admin only)

## Sample Data

The application comes pre-loaded with 8 sample service providers across different categories. You can manage these through the admin dashboard.

## Row Level Security (RLS)

The application implements comprehensive RLS policies in Supabase:

- Users can only view and update their own profiles
- All authenticated users can view providers
- Only admins can create, update, and delete providers
- Users can only view their own bookings (admins can view all)
- Users can create bookings and reviews

## Features Breakdown

### Authentication
- Email/password authentication via Supabase Auth
- Protected routes with role-based access control
- Automatic profile creation on signup
- Persistent sessions

### Dark Mode
- System-wide dark mode toggle
- Persists user preference in localStorage
- Smooth transitions between themes

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly UI elements
- Optimized for all screen sizes

### Animations
- Smooth page transitions with Framer Motion
- Hover effects on interactive elements
- Loading states for async operations
- Toast notifications for user feedback

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues or questions, please create an issue in the repository.
