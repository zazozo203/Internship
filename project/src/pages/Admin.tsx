import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Provider, Booking } from '../types';
import { toast } from 'react-toastify';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle
} from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { motion, AnimatePresence } from 'framer-motion';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'overview' | 'providers' | 'bookings'>('overview');
  const [providers, setProviders] = useState<Provider[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProviderModal, setShowProviderModal] = useState(false);
  const [editingProvider, setEditingProvider] = useState<Provider | null>(null);

  const [providerForm, setProviderForm] = useState({
    name: '',
    category: 'Electrician',
    location: '',
    price: '',
    description: '',
    verified: false,
    image_url: '',
    phone: '',
    email: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [providersRes, bookingsRes, usersRes] = await Promise.all([
        supabase.from('providers').select('*').order('created_at', { ascending: false }),
        supabase.from('bookings').select('*, provider:providers(*), user:profiles(*)').order('created_at', { ascending: false }),
        supabase.from('profiles').select('*')
      ]);

      if (providersRes.error) throw providersRes.error;
      if (bookingsRes.error) throw bookingsRes.error;
      if (usersRes.error) throw usersRes.error;

      setProviders(providersRes.data || []);
      setBookings(bookingsRes.data || []);
      setUsers(usersRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleProviderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const providerData = {
        ...providerForm,
        price: parseFloat(providerForm.price)
      };

      if (editingProvider) {
        const { error } = await supabase
          .from('providers')
          .update(providerData)
          .eq('id', editingProvider.id);

        if (error) throw error;
        toast.success('Provider updated successfully');
      } else {
        const { error } = await supabase
          .from('providers')
          .insert([providerData]);

        if (error) throw error;
        toast.success('Provider added successfully');
      }

      setShowProviderModal(false);
      resetForm();
      fetchData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to save provider');
    }
  };

  const handleDeleteProvider = async (id: string) => {
    if (!confirm('Are you sure you want to delete this provider?')) return;

    try {
      const { error } = await supabase
        .from('providers')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Provider deleted successfully');
      fetchData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete provider');
    }
  };

  const handleEditProvider = (provider: Provider) => {
    setEditingProvider(provider);
    setProviderForm({
      name: provider.name,
      category: provider.category,
      location: provider.location,
      price: provider.price.toString(),
      description: provider.description,
      verified: provider.verified,
      image_url: provider.image_url || '',
      phone: provider.phone || '',
      email: provider.email || ''
    });
    setShowProviderModal(true);
  };

  const handleUpdateBookingStatus = async (bookingId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', bookingId);

      if (error) throw error;
      toast.success('Booking status updated');
      fetchData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update booking');
    }
  };

  const resetForm = () => {
    setProviderForm({
      name: '',
      category: 'Electrician',
      location: '',
      price: '',
      description: '',
      verified: false,
      image_url: '',
      phone: '',
      email: ''
    });
    setEditingProvider(null);
  };

  const sidebarLinks = [
    { to: '/admin', icon: LayoutDashboard, label: 'Overview' },
    { to: '/admin/providers', icon: Users, label: 'Providers' },
    { to: '/admin/bookings', icon: Calendar, label: 'Bookings' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar links={sidebarLinks} />

      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Admin Dashboard
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Users</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {users.length}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Providers</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {providers.length}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                  <Calendar className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Active Bookings</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {bookings.filter(b => b.status === 'pending' || b.status === 'approved').length}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="mb-6 flex space-x-4 border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-4 px-2 font-medium transition-colors ${
                activeTab === 'overview'
                  ? 'border-b-2 border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('providers')}
              className={`pb-4 px-2 font-medium transition-colors ${
                activeTab === 'providers'
                  ? 'border-b-2 border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Manage Providers
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`pb-4 px-2 font-medium transition-colors ${
                activeTab === 'bookings'
                  ? 'border-b-2 border-blue-600 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Manage Bookings
            </button>
          </div>

          {activeTab === 'providers' && (
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Providers
                </h2>
                <Button
                  variant="primary"
                  onClick={() => {
                    resetForm();
                    setShowProviderModal(true);
                  }}
                >
                  <Plus className="w-5 h-5" />
                  Add Provider
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Price
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {providers.map((provider) => (
                      <tr key={provider.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                          {provider.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                          {provider.category}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                          {provider.location}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400">
                          ${provider.price}/hr
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {provider.verified ? (
                            <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                              Verified
                            </span>
                          ) : (
                            <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                              Unverified
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleEditProvider(provider)}
                              className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProvider(provider.id)}
                              className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {activeTab === 'bookings' && (
            <Card>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Bookings
              </h2>

              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {booking.provider?.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Customer: {booking.user?.name}
                        </p>
                        {booking.service_date && (
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Date: {new Date(booking.service_date).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                        booking.status === 'approved' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                        booking.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                      }`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                    </div>

                    {booking.notes && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Notes: {booking.notes}
                      </p>
                    )}

                    <div className="flex items-center space-x-2">
                      {booking.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => handleUpdateBookingStatus(booking.id, 'approved')}
                          >
                            <CheckCircle className="w-4 h-4" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => handleUpdateBookingStatus(booking.id, 'cancelled')}
                          >
                            <XCircle className="w-4 h-4" />
                            Cancel
                          </Button>
                        </>
                      )}
                      {booking.status === 'approved' && (
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => handleUpdateBookingStatus(booking.id, 'completed')}
                        >
                          <CheckCircle className="w-4 h-4" />
                          Mark Complete
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Recent Bookings
                </h2>
                <div className="space-y-3">
                  {bookings.slice(0, 5).map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-3">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {booking.provider?.name}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {booking.user?.name}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                        booking.status === 'approved' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                        'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Top Providers
                </h2>
                <div className="space-y-3">
                  {providers
                    .sort((a, b) => b.rating - a.rating)
                    .slice(0, 5)
                    .map((provider) => (
                      <div key={provider.id} className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-3">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {provider.name}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {provider.category}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {provider.rating.toFixed(1)}
                          </p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            ${provider.price}/hr
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {showProviderModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowProviderModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {editingProvider ? 'Edit Provider' : 'Add Provider'}
              </h2>

              <form onSubmit={handleProviderSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Name"
                    value={providerForm.name}
                    onChange={(e) => setProviderForm({ ...providerForm, name: e.target.value })}
                    required
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Category
                    </label>
                    <select
                      value={providerForm.category}
                      onChange={(e) => setProviderForm({ ...providerForm, category: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                      required
                    >
                      <option>Electrician</option>
                      <option>Plumber</option>
                      <option>Cleaner</option>
                      <option>Tutor</option>
                      <option>Tailor</option>
                    </select>
                  </div>

                  <Input
                    label="Location"
                    value={providerForm.location}
                    onChange={(e) => setProviderForm({ ...providerForm, location: e.target.value })}
                    required
                  />

                  <Input
                    label="Price per hour"
                    type="number"
                    step="0.01"
                    value={providerForm.price}
                    onChange={(e) => setProviderForm({ ...providerForm, price: e.target.value })}
                    required
                  />

                  <Input
                    label="Phone"
                    type="tel"
                    value={providerForm.phone}
                    onChange={(e) => setProviderForm({ ...providerForm, phone: e.target.value })}
                  />

                  <Input
                    label="Email"
                    type="email"
                    value={providerForm.email}
                    onChange={(e) => setProviderForm({ ...providerForm, email: e.target.value })}
                  />
                </div>

                <Input
                  label="Image URL"
                  value={providerForm.image_url}
                  onChange={(e) => setProviderForm({ ...providerForm, image_url: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description
                  </label>
                  <textarea
                    value={providerForm.description}
                    onChange={(e) => setProviderForm({ ...providerForm, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
                    required
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="verified"
                    checked={providerForm.verified}
                    onChange={(e) => setProviderForm({ ...providerForm, verified: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="verified" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Verified Provider
                  </label>
                </div>

                <div className="flex space-x-3 pt-4">
                  <Button type="submit" variant="primary" className="flex-1">
                    {editingProvider ? 'Update' : 'Add'} Provider
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      setShowProviderModal(false);
                      resetForm();
                    }}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
