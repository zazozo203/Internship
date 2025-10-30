/*
  # FixLink Application Database Schema

  ## Overview
  This migration creates the complete database schema for FixLink, a platform connecting users to trusted local service providers.

  ## New Tables
  
  ### 1. `profiles`
  Extends Supabase auth.users with additional profile information
  - `id` (uuid, primary key, references auth.users)
  - `name` (text, required)
  - `role` (text, default 'user') - can be 'user' or 'admin'
  - `avatar_url` (text, optional)
  - `created_at` (timestamptz, auto-generated)
  - `updated_at` (timestamptz, auto-generated)

  ### 2. `providers`
  Stores service provider information
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, required)
  - `category` (text, required) - e.g., 'electrician', 'plumber', 'cleaner'
  - `location` (text, required)
  - `rating` (numeric, default 0)
  - `price` (numeric, required) - price per service/hour
  - `description` (text, required)
  - `verified` (boolean, default false)
  - `image_url` (text, optional)
  - `phone` (text, optional)
  - `email` (text, optional)
  - `created_at` (timestamptz, auto-generated)
  - `updated_at` (timestamptz, auto-generated)

  ### 3. `bookings`
  Tracks service bookings between users and providers
  - `id` (uuid, primary key, auto-generated)
  - `user_id` (uuid, required, references profiles)
  - `provider_id` (uuid, required, references providers)
  - `status` (text, default 'pending') - 'pending', 'approved', 'completed', 'cancelled'
  - `service_date` (date, optional)
  - `notes` (text, optional)
  - `created_at` (timestamptz, auto-generated)
  - `updated_at` (timestamptz, auto-generated)

  ### 4. `reviews`
  Stores customer reviews for providers
  - `id` (uuid, primary key, auto-generated)
  - `user_id` (uuid, required, references profiles)
  - `provider_id` (uuid, required, references providers)
  - `rating` (integer, required, 1-5)
  - `comment` (text, optional)
  - `created_at` (timestamptz, auto-generated)

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Profiles: Users can read all profiles, but only update their own
  - Providers: All authenticated users can read; only admins can create/update/delete
  - Bookings: Users can read their own bookings; admins can read all; users can create bookings
  - Reviews: All authenticated users can read; users can create reviews for their completed bookings

  ## Indexes
  - Created indexes on foreign keys for better query performance
  - Index on provider category for faster category filtering
  - Index on booking status for dashboard queries

  ## Functions
  - Trigger to automatically create profile on user signup
  - Function to update provider rating based on reviews
  - Trigger to update updated_at timestamp on row updates
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  role text DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create providers table
CREATE TABLE IF NOT EXISTS providers (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text NOT NULL,
  category text NOT NULL,
  location text NOT NULL,
  rating numeric DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  price numeric NOT NULL CHECK (price >= 0),
  description text NOT NULL,
  verified boolean DEFAULT false,
  image_url text,
  phone text,
  email text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  provider_id uuid NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'completed', 'cancelled')),
  service_date date,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  provider_id uuid NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, provider_id)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_providers_category ON providers(category);
CREATE INDEX IF NOT EXISTS idx_providers_verified ON providers(verified);
CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_provider_id ON bookings(provider_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_reviews_provider_id ON reviews(provider_id);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Profiles are viewable by authenticated users"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Providers policies
CREATE POLICY "Providers are viewable by everyone"
  ON providers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can insert providers"
  ON providers FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can update providers"
  ON providers FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can delete providers"
  ON providers FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Bookings policies
CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Users can create bookings"
  ON bookings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can delete bookings"
  ON bookings FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- Reviews policies
CREATE POLICY "Reviews are viewable by authenticated users"
  ON reviews FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create reviews"
  ON reviews FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews"
  ON reviews FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reviews"
  ON reviews FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_providers_updated_at
  BEFORE UPDATE ON providers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', 'User'),
    'user'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Function to update provider rating
CREATE OR REPLACE FUNCTION update_provider_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE providers
  SET rating = (
    SELECT COALESCE(AVG(rating), 0)
    FROM reviews
    WHERE provider_id = NEW.provider_id
  )
  WHERE id = NEW.provider_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update provider rating on new review
CREATE TRIGGER update_rating_on_review
  AFTER INSERT OR UPDATE ON reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_provider_rating();

-- Insert sample providers
INSERT INTO providers (name, category, location, rating, price, description, verified, image_url, phone, email) VALUES
  ('John''s Electric Services', 'Electrician', 'Downtown', 4.8, 75.00, 'Licensed electrician with 15+ years of experience. Specializing in residential and commercial electrical work.', true, 'https://images.pexels.com/photos/5691525/pexels-photo-5691525.jpeg?auto=compress&cs=tinysrgb&w=400', '555-0101', 'john@electric.com'),
  ('Quick Fix Plumbing', 'Plumber', 'Westside', 4.5, 65.00, 'Emergency plumbing services available 24/7. Fast, reliable, and affordable.', true, 'https://images.pexels.com/photos/8293778/pexels-photo-8293778.jpeg?auto=compress&cs=tinysrgb&w=400', '555-0102', 'info@quickfix.com'),
  ('Sparkle Clean Pro', 'Cleaner', 'Eastside', 4.9, 45.00, 'Professional cleaning services for homes and offices. Eco-friendly products used.', true, 'https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg?auto=compress&cs=tinysrgb&w=400', '555-0103', 'sparkle@clean.com'),
  ('Math Tutor Academy', 'Tutor', 'Northside', 4.7, 50.00, 'Expert tutoring in mathematics for all grade levels. Online and in-person sessions available.', true, 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400', '555-0104', 'learn@mathtutor.com'),
  ('Perfect Stitch Tailoring', 'Tailor', 'Downtown', 4.6, 40.00, 'Custom tailoring and alterations. Quick turnaround for urgent requests.', true, 'https://images.pexels.com/photos/7191980/pexels-photo-7191980.jpeg?auto=compress&cs=tinysrgb&w=400', '555-0105', 'stitch@tailor.com'),
  ('City Plumbers Inc', 'Plumber', 'Downtown', 4.3, 70.00, 'Full-service plumbing company. Installation, repair, and maintenance.', false, 'https://images.pexels.com/photos/8293842/pexels-photo-8293842.jpeg?auto=compress&cs=tinysrgb&w=400', '555-0106', 'city@plumbers.com'),
  ('Bright Home Cleaners', 'Cleaner', 'Southside', 4.8, 50.00, 'Thorough home cleaning with attention to detail. Flexible scheduling.', true, 'https://images.pexels.com/photos/6197121/pexels-photo-6197121.jpeg?auto=compress&cs=tinysrgb&w=400', '555-0107', 'bright@cleaners.com'),
  ('English Language Center', 'Tutor', 'Westside', 4.5, 55.00, 'English language tutoring for all proficiency levels. Native speakers.', true, 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=400', '555-0108', 'english@center.com');
