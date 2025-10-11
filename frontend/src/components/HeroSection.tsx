import React from 'react';
import { Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-16">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-3">
            Find student-friendly hostels near your campus
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Affordable, safe, and comfortable hostel options for students. Compare amenities, prices, and availability in one place.
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-card/90 border border-border rounded-full shadow-sm backdrop-blur-sm p-2">
          <div className="flex flex-col md:flex-row items-stretch md:items-center">
            {/* Location */}
            <div className="flex-1 flex items-center gap-3 px-4 py-2">
              <MapPin className="w-4 h-4 text-foreground/70" />
              <div className="w-full">
                <div className="text-xs text-muted-foreground">Location</div>
                <input
                  type="text"
                  placeholder="Where to?"
                  className="w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="px-2 py-2 flex items-center justify-center">
              <Button className="rounded-full bg-[hsl(var(--primary))] text-white hover:opacity-90">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Host CTA */}
        <div className="mt-6 text-center">
          <a
            href="/become-host"
            className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-border bg-card hover:bg-secondary transition-colors"
          >
            Become a host
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;