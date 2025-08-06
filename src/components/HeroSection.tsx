import React from 'react';
import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const amenities = ['Kitchen', 'Gym', 'Study Hall', 'Laundry', 'WiFi'];

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background with faint hostel illustration */}
      <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 1000'%3E%3Cpath d='M200 300h600v400H200z' fill='none' stroke='%23000' stroke-width='2'/%3E%3Cpath d='M250 350h100v150H250zM400 350h100v150H400zM550 350h100v150H550z' fill='none' stroke='%23000' stroke-width='1'/%3E%3Cpath d='M200 300L500 150L800 300' fill='none' stroke='%23000' stroke-width='2'/%3E%3C/svg%3E")`
        }}
      ></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Find Your Perfect
          <br />
          <span className="bg-white/20 px-4 py-2 rounded-2xl backdrop-blur-sm">
            Hostel Stay
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto">
          Discover amazing hostels worldwide. Connect with fellow travelers.
        </p>

        {/* Main Search */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-floating max-w-3xl mx-auto mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary w-5 h-5" />
              <input
                type="text"
                placeholder="Where would you like to stay?"
                className="w-full pl-12 pr-4 py-4 bg-sage-light/30 border border-sage rounded-2xl text-foreground placeholder-muted-foreground outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-smooth"
              />
            </div>
            
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:shadow-floating transition-all duration-300 px-8 py-4 rounded-2xl"
            >
              <Search className="w-5 h-5 mr-2" />
              Search
            </Button>
          </div>
        </div>

        {/* Amenity Tags */}
        <div className="flex flex-wrap justify-center gap-3">
          {amenities.map((amenity) => (
            <button
              key={amenity}
              className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-2xl backdrop-blur-sm border border-white/20 hover:border-white/40 transition-smooth"
            >
              {amenity}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-20 w-12 h-12 bg-white/10 rounded-full animate-pulse delay-500"></div>
    </section>
  );
};

export default HeroSection;