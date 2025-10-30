import { useNavigate } from 'react-router-dom';
import { Provider } from '../../types';
import Card from './Card';
import { MapPin, Star, DollarSign, CheckCircle } from 'lucide-react';
import Button from './Button';

interface ProviderCardProps {
  provider: Provider;
}

export default function ProviderCard({ provider }: ProviderCardProps) {
  const navigate = useNavigate();

  return (
    <Card hoverable className="h-full flex flex-col">
      <div className="relative h-48 -mx-6 -mt-6 mb-4">
        <img
          src={provider.image_url || 'https://images.pexels.com/photos/5691525/pexels-photo-5691525.jpeg?auto=compress&cs=tinysrgb&w=400'}
          alt={provider.name}
          className="w-full h-full object-cover rounded-t-xl"
        />
        {provider.verified && (
          <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full flex items-center space-x-1 text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            <span>Verified</span>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {provider.name}
        </h3>

        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>{provider.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-gray-900 dark:text-white">{provider.rating.toFixed(1)}</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2 flex-1">
          {provider.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 font-bold text-lg">
            <DollarSign className="w-5 h-5" />
            <span>{provider.price.toFixed(2)}</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">/hr</span>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate(`/provider/${provider.id}`)}
          >
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
}
