import React, { useMemo, useState } from 'react';
import HostelCard from './HostelCard';
import { useQuery } from '@tanstack/react-query';
import { getHostels, Hostel as HostelType } from '@/lib/api';
import hostelDorm from '@/assets/hostel-dorm.jpg';

const HostelGrid = () => {
  const [q, setQ] = useState('');
  const [location, setLocation] = useState('');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [minRating, setMinRating] = useState<string>('');

  const params = useMemo(() => ({ q, location, minPrice, maxPrice, minRating }), [q, location, minPrice, maxPrice, minRating]);
  const { data, isLoading, isError } = useQuery({
    queryKey: ['hostels', params],
    queryFn: () => getHostels(params),
  });

  const hostels = (data || []).map((h: HostelType) => ({
    id: h._id,
    name: h.name,
    location: h.location,
    price: h.price,
    rating: h.rating ?? 0,
    reviewCount: 0,
    image: (h.photos && h.photos.length > 0 ? h.photos[0] : hostelDorm),
    photos: h.photos || [],
    amenities: h.amenities || [],
    distance: '',
    isFavorite: false,
    description: h.description || '',
  }));

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
            Explore bunker stays
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Handpicked, cozy underground-inspired spaces for every kind of trip.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-5 gap-3">
          <input className="rounded-full border border-border bg-card px-4 py-2" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
          <input className="rounded-full border border-border bg-card px-4 py-2" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
          <input className="rounded-full border border-border bg-card px-4 py-2" placeholder="Min price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
          <input className="rounded-full border border-border bg-card px-4 py-2" placeholder="Max price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
          <input className="rounded-full border border-border bg-card px-4 py-2" placeholder="Min rating" value={minRating} onChange={(e) => setMinRating(e.target.value)} />
        </div>

        {isLoading && <div className="text-center text-muted-foreground">Loading hostels…</div>}
        {isError && <div className="text-center text-destructive">Failed to load hostels.</div>}
        {!isLoading && !isError && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {hostels.map((hostel) => (
              <HostelCard key={hostel.id} hostel={hostel} />
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <button className="px-6 py-3 rounded-full border border-border bg-card hover:bg-secondary transition-colors">
            Show more stays
          </button>
        </div>
      </div>
    </section>
  );
};

export default HostelGrid;