import React from 'react';
import HostelCard from './HostelCard';
import hostelDorm from '@/assets/hostel-dorm.jpg';
import hostelCommon from '@/assets/hostel-common.jpg';

const HostelGrid = () => {
  // Mock data for demonstration
  const hostels = [
    {
      id: '1',
      name: 'Downtown Backpackers',
      location: 'New York City, NY',
      price: 45,
      rating: 4.8,
      reviewCount: 324,
      image: hostelDorm,
      amenities: ['WiFi', 'Kitchen', 'Laundry', 'Study Hall'],
      distance: '0.5 km from center',
      isFavorite: false,
    },
    {
      id: '2',
      name: 'Coastal Nomad Hub',
      location: 'Santa Monica, CA',
      price: 52,
      rating: 4.6,
      reviewCount: 189,
      image: hostelCommon,
      amenities: ['WiFi', 'Kitchen', 'Gym', 'Laundry'],
      distance: '2 blocks from beach',
      isFavorite: true,
    },
    {
      id: '3',
      name: 'Urban Explorer Lodge',
      location: 'Austin, TX',
      price: 38,
      rating: 4.7,
      reviewCount: 256,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
      amenities: ['WiFi', 'Kitchen', 'Study Hall', 'Gym'],
      distance: '1.2 km from center',
      isFavorite: false,
    },
    {
      id: '4',
      name: 'Mountain View Hostel',
      location: 'Denver, CO',
      price: 42,
      rating: 4.5,
      reviewCount: 178,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
      amenities: ['WiFi', 'Kitchen', 'Laundry'],
      distance: '3.1 km from center',
      isFavorite: false,
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Discover the most popular hostels chosen by travelers like you
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From vibrant city centers to peaceful coastal retreats, find your perfect hostel experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {hostels.map((hostel) => (
            <HostelCard key={hostel.id} hostel={hostel} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-primary text-primary-foreground px-8 py-3 rounded-2xl hover:shadow-floating transition-all duration-300">
            Show More Hostels
          </button>
        </div>
      </div>
    </section>
  );
};

export default HostelGrid;