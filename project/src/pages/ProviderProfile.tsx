import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../contexts/AuthContext';
import { Provider, Review } from '../types';
import { toast } from 'react-toastify';
import { MapPin, Star, DollarSign, Phone, Mail, CheckCircle, ArrowLeft } from 'lucide-react';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { motion } from 'framer-motion';

export default function ProviderProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [provider, setProvider] = useState<Provider | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [serviceDate, setServiceDate] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (id) {
      fetchProvider();
      fetchReviews();
    }
  }, [id]);

  const fetchProvider = async () => {
    try {
      const { data, error } = await supabase
        .from('providers')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      setProvider(data);
    } catch (error) {
      console.error('Error fetching provider:', error);
      toast.error('Provider not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*, user:profiles(name)')
        .eq('provider_id', id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReviews(data || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error('Please sign in to book a service');
      navigate('/login');
      return;
    }

    setBookingLoading(true);
    try {
      const { error } = await supabase
        .from('bookings')
        .insert({
          user_id: user.id,
          provider_id: id,
          service_date: serviceDate || null,
          notes: notes || null,
          status: 'pending'
        });

      if (error) throw error;

      toast.success('Booking request sent successfully!');
      setShowBookingForm(false);
      setServiceDate('');
      setNotes('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to create booking');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!provider) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <div className="relative h-64 md:h-96 -mx-6 -mt-6 mb-6">
                <img
                  src={provider.image_url || 'https://images.pexels.com/photos/5691525/pexels-photo-5691525.jpeg?auto=compress&cs=tinysrgb&w=800'}
                  alt={provider.name}
                  className="w-full h-full object-cover rounded-t-xl"
                />
                {provider.verified && (
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium">
                    <CheckCircle className="w-5 h-5" />
                    <span>Verified Provider</span>
                  </div>
                )}
              </div>

              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {provider.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                  <MapPin className="w-5 h-5" />
                  <span>{provider.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-gray-900 dark:text-white font-semibold">
                    {provider.rating.toFixed(1)}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
                  </span>
                </div>
                <div className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                  {provider.category}
                </div>
              </div>

              <div className="prose dark:prose-invert max-w-none mb-6">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                  About
                </h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {provider.description}
                </p>
              </div>

              {(provider.phone || provider.email) && (
                <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-3">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
                    Contact Information
                  </h2>
                  {provider.phone && (
                    <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                      <Phone className="w-5 h-5" />
                      <span>{provider.phone}</span>
                    </div>
                  )}
                  {provider.email && (
                    <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                      <Mail className="w-5 h-5" />
                      <span>{provider.email}</span>
                    </div>
                  )}
                </div>
              )}
            </Card>

            <Card>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                Customer Reviews
              </h2>
              {reviews.length === 0 ? (
                <p className="text-gray-600 dark:text-gray-400">No reviews yet.</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {review.user?.name || 'Anonymous'}
                        </span>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300 dark:text-gray-600'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      {review.comment && (
                        <p className="text-gray-600 dark:text-gray-300">{review.comment}</p>
                      )}
                      <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                        {new Date(review.created_at).toLocaleDateString()}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-2 text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  <DollarSign className="w-8 h-8" />
                  <span>{provider.price.toFixed(2)}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400">per hour</p>
              </div>

              {!showBookingForm ? (
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => {
                    if (!user) {
                      toast.error('Please sign in to book a service');
                      navigate('/login');
                      return;
                    }
                    setShowBookingForm(true);
                  }}
                >
                  Book Now
                </Button>
              ) : (
                <form onSubmit={handleBooking} className="space-y-4">
                  <Input
                    type="date"
                    label="Preferred Service Date"
                    value={serviceDate}
                    onChange={(e) => setServiceDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Additional Notes
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                      placeholder="Any specific requirements or details..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-full"
                      isLoading={bookingLoading}
                    >
                      Confirm Booking
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      className="w-full"
                      onClick={() => setShowBookingForm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
