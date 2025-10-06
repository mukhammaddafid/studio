'use client';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { restaurants } from '@/lib/data';
import { RestaurantCard } from '@/components/restaurants/restaurant-card';
import { Search } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

export default function RestaurantsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const { language } = useLanguage();

  const filteredRestaurants = restaurants.filter(
    (r) =>
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.location.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const placeholder = language === 'id' ? 'Cari restoran, masakan, lokasi...' : 'Search restaurants, cuisines, locations...';
  const notFoundTitle = language === 'id' ? 'Restoran Tidak Ditemukan' : 'No Restaurants Found';
  const notFoundDescription = language === 'id' ? 'Coba sesuaikan istilah pencarian Anda.' : 'Try adjusting your search terms.';

  return (
    <div className="space-y-8">
      <div className="relative max-w-2xl mx-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder={placeholder}
          className="w-full pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      {filteredRestaurants.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <h2 className="font-headline text-2xl font-semibold">{notFoundTitle}</h2>
            <p className="text-muted-foreground mt-2">{notFoundDescription}</p>
        </div>
      )}
    </div>
  );
}
