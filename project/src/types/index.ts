export interface User {
  id: string;
  email: string;
}

export interface Profile {
  id: string;
  name: string;
  role: 'user' | 'admin';
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Provider {
  id: string;
  name: string;
  category: string;
  location: string;
  rating: number;
  price: number;
  description: string;
  verified: boolean;
  image_url?: string;
  phone?: string;
  email?: string;
  created_at: string;
  updated_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  provider_id: string;
  status: 'pending' | 'approved' | 'completed' | 'cancelled';
  service_date?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
  provider?: Provider;
  user?: Profile;
}

export interface Review {
  id: string;
  user_id: string;
  provider_id: string;
  rating: number;
  comment?: string;
  created_at: string;
  user?: Profile;
}

export interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
}
