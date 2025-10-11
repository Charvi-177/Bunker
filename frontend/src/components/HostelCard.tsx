import React from 'react';
import { Heart, Star, MapPin, Wifi, UtensilsCrossed, Dumbbell, BookOpen, Shirt, Sparkles, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { getFavorites, toggleFavorite } from '@/lib/api';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

interface HostelCardProps {
  hostel: {
    id: string;
    name: string;
    location: string;
    price: number;
    rating: number;
    reviewCount: number;
    image: string;
    photos?: string[];
    amenities: string[];
    distance?: string;
    isFavorite?: boolean;
    description?: string;
  };
}

const amenityIcons: Record<string, any> = {
  WiFi: Wifi,
  Kitchen: UtensilsCrossed,
  Gym: Dumbbell,
  'Study Hall': BookOpen,
  Laundry: Shirt,
  'Common Area': Sparkles,
  Pool: Zap,
  Rooftop: Sparkles,
};

const HostelCard: React.FC<HostelCardProps> = ({ hostel }) => {
  const [isFavorite, setIsFavorite] = React.useState<boolean>(() => getFavorites().includes(hostel.id));

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const next = toggleFavorite(hostel.id);
    setIsFavorite(next.includes(hostel.id));
  };

  return (
    <Link to={`/hostel/${hostel.id}`} className="block h-full">
      <Card className="group bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full">
        <div className="relative">
          {/* Image/Carousel */}
          <div className="relative h-56 overflow-hidden">
            {hostel.photos && hostel.photos.length > 1 ? (
              <div className="relative h-full">
                <Carousel className="h-full">
                  <CarouselContent className="h-full">
                    {hostel.photos.slice(0, 6).map((src) => (
                      <CarouselItem key={src} className="h-56">
                        {/* eslint-disable-next-line jsx-a11y/alt-text */}
                        <img src={src} className="w-full h-full object-cover" />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden md:flex" />
                  <CarouselNext className="hidden md:flex" />
                </Carousel>
              </div>
            ) : (
              <img
                src={hostel.image}
                alt={hostel.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}

            {/* Favorite Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-3 right-3 bg-white/80 hover:bg-white text-foreground rounded-full shadow-sm"
              onClick={handleFavoriteClick}
              aria-label="Toggle favorite"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>

            {/* Price Badge */}
            <div className="absolute bottom-3 right-3 bg-black/70 text-white px-3 py-1.5 rounded-full text-sm">
              ${hostel.price} <span className="opacity-80">/ visit</span>
            </div>
          </div>

          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-semibold text-foreground truncate mr-2">{hostel.name}</h3>
              <div className="flex items-center gap-1 text-sm">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="font-medium">{hostel.rating}</span>
                <span className="text-muted-foreground">({hostel.reviewCount})</span>
              </div>
            </div>

          <div className="flex items-center text-muted-foreground text-sm mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="truncate">{hostel.location}</span>
          </div>
          {hostel.description && (
            <p className="text-sm text-foreground/80 line-clamp-2 mb-3">
              {hostel.description}
            </p>
          )}

          {/* Amenities */}
          <div className="flex flex-wrap gap-2 mb-4">
            {hostel.amenities.slice(0, 3).map((amenity) => {
              const Icon = amenityIcons[amenity] || Sparkles;
              return (
                <span
                  key={amenity}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-secondary text-foreground/80"
                >
                  <Icon className="w-3 h-3" />
                  {amenity}
                </span>
              );
            })}
            {hostel.amenities.length > 3 && (
              <Badge variant="secondary">+{hostel.amenities.length - 3}</Badge>
            )}
          </div>

            <Button className="w-full rounded-xl bg-[hsl(var(--primary))] text-white hover:opacity-90">
              View details
            </Button>
          </CardContent>
        </div>
      </Card>
    </Link>
  );
}
;

export default HostelCard;