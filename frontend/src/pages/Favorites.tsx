import React, { useMemo } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HostelCard from '@/components/HostelCard';
import { useQuery } from '@tanstack/react-query';
import { getFavorites, getHostels, Hostel as HostelType } from '@/lib/api';
import hostelDorm from '@/assets/hostel-dorm.jpg';

const Favorites: React.FC = () => {
  const favIds = useMemo(() => new Set(getFavorites()), []);
  const { data, isLoading, isError } = useQuery({ queryKey: ['hostels', 'favorites'], queryFn: () => getHostels() });

  const favHostels = (data || [])
    .filter((h: HostelType) => favIds.has(h._id))
    .map((h: HostelType) => ({
      id: h._id,
      name: h.name,
      location: h.location,
      price: h.price,
      rating: h.rating ?? 0,
      reviewCount: 0,
      image: hostelDorm,
      amenities: h.amenities || [],
      distance: '',
      isFavorite: true,
      description: h.description || '',
    }));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Your favorites</h1>
          <p className="text-muted-foreground">Hostels you've saved for later</p>
        </div>

        {isLoading && <div className="text-center text-muted-foreground">Loading…</div>}
        {isError && <div className="text-center text-destructive">Failed to load favorites.</div>}

        {!isLoading && !isError && (
          favHostels.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favHostels.map((hostel) => (
                <HostelCard key={hostel.id} hostel={hostel} />
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground">No favorites yet.</div>
          )
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Favorites;
