# FixLink Setup Guide

## Quick Start Guide

### Step 1: Install Dependencies

Open your terminal in VS Code and run:

```bash
npm install
```

### Step 2: Supabase Setup

Your Supabase database is already configured! The schema includes:
- ✅ User profiles table
- ✅ Service providers table
- ✅ Bookings table
- ✅ Reviews table
- ✅ Row Level Security policies
- ✅ Sample provider data

Your `.env` file already contains the Supabase credentials.

### Step 3: Run the Application

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Step 4: Create Your First Account

1. Click "Sign Up" in the navbar
2. Enter your details:
   - Full Name: Your Name
   - Email: your@email.com
   - Password: (at least 6 characters)
3. Click "Create Account"
4. You'll be redirected to login
5. Sign in with your credentials

### Step 5: Make Yourself an Admin (Optional)

To access the admin dashboard:

1. Go to your Supabase project dashboard at [supabase.com](https://supabase.com)
2. Navigate to **Table Editor** in the sidebar
3. Click on the **profiles** table
4. Find your user row (search by your email/name)
5. Click on the `role` field
6. Change it from `user` to `admin`
7. Click save (checkmark)
8. Log out of FixLink and log back in
9. You'll now see an "Admin" button in the navbar

## Testing the Application

### As a Regular User:

1. **Browse Providers**: The home page shows all service providers
2. **Search**: Use the search bar to find providers by name, category, or location
3. **Filter by Category**: Click on category cards to filter providers
4. **View Provider**: Click "View Details" on any provider card
5. **Book Service**:
   - On provider page, click "Book Now"
   - Choose a date (optional)
   - Add notes (optional)
   - Click "Confirm Booking"
6. **View Dashboard**: Click "Dashboard" to see your bookings

### As an Admin:

1. **Admin Dashboard**: Click "Admin" in the navbar
2. **Overview Tab**: See statistics and recent activity
3. **Manage Providers**:
   - Click "Add Provider" to create new providers
   - Edit existing providers with the pencil icon
   - Delete providers with the trash icon
   - Toggle verification status
4. **Manage Bookings**:
   - Approve pending bookings
   - Mark approved bookings as complete
   - Cancel bookings if needed

## Features to Test

### Authentication
- ✅ Sign up with new account
- ✅ Login with credentials
- ✅ Sign out
- ✅ Protected routes (try accessing /dashboard before login)

### User Dashboard
- ✅ View booking history
- ✅ See booking status (pending, approved, completed, cancelled)
- ✅ View statistics

### Provider Discovery
- ✅ Browse all providers
- ✅ Search by keywords
- ✅ Filter by category
- ✅ View ratings and reviews
- ✅ See verified badges

### Booking System
- ✅ Create booking requests
- ✅ Add service dates
- ✅ Include notes
- ✅ Track booking status

### Admin Operations
- ✅ Add new providers
- ✅ Edit provider information
- ✅ Delete providers
- ✅ Verify providers
- ✅ Approve/reject bookings
- ✅ Mark bookings complete

### Dark Mode
- ✅ Toggle between light/dark themes
- ✅ Preference persists across sessions
- ✅ Smooth transitions

### Responsive Design
- ✅ Test on mobile (DevTools responsive mode)
- ✅ Test on tablet
- ✅ Test on desktop

## Default Sample Providers

The app comes with 8 pre-loaded providers:

1. **John's Electric Services** - Electrician (Downtown) - $75/hr
2. **Quick Fix Plumbing** - Plumber (Westside) - $65/hr
3. **Sparkle Clean Pro** - Cleaner (Eastside) - $45/hr
4. **Math Tutor Academy** - Tutor (Northside) - $50/hr
5. **Perfect Stitch Tailoring** - Tailor (Downtown) - $40/hr
6. **City Plumbers Inc** - Plumber (Downtown) - $70/hr
7. **Bright Home Cleaners** - Cleaner (Southside) - $50/hr
8. **English Language Center** - Tutor (Westside) - $55/hr

## Troubleshooting

### Issue: "Missing Supabase environment variables"
**Solution**: Check that your `.env` file contains `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

### Issue: Can't see admin features after changing role
**Solution**: Log out completely and log back in. The profile data is cached on login.

### Issue: Build warnings about chunk size
**Solution**: This is normal for development. The app works fine. For production, consider code splitting.

### Issue: Provider images not loading
**Solution**: The sample data uses Pexels URLs. Check your internet connection.

## Production Deployment

### Build for Production

```bash
npm run build
```

This creates optimized files in the `dist` folder.

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts
4. Add environment variables in Vercel dashboard
5. Redeploy

### Deploy to Netlify

1. Install Netlify CLI: `npm i -g netlify-cli`
2. Run: `netlify deploy --prod`
3. Build directory: `dist`
4. Add environment variables in Netlify dashboard

## Tips for Development

1. **Hot Reload**: Changes to code automatically refresh the browser
2. **Type Safety**: TypeScript will show errors in your editor
3. **Console Logs**: Check browser console for debugging
4. **Supabase Logs**: Check Supabase dashboard for database errors
5. **Network Tab**: Use DevTools Network tab to see API calls

## Next Steps

1. Customize the design and colors
2. Add more provider categories
3. Implement a rating system for users to leave reviews
4. Add email notifications for bookings
5. Implement payment integration
6. Add provider availability calendar
7. Create a mobile app version

## Support Resources

- [React Documentation](https://react.dev)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)

Enjoy building with FixLink!
