import React from 'react';
import { Heart, Star, MapPin, Wifi, UtensilsCrossed, Dumbbell, BookOpen, Shirt } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from "react-router-dom";

interface HostelCardProps {
  hostel: {
    id: string;
    name: string;
    location: string;
    price: number;
    rating: number;
    reviewCount: number;
    image: string;
    amenities: string[];
    distance?: string;
    isFavorite?: boolean;
  };
}

const amenityIcons = {
  WiFi: Wifi,
  Kitchen: UtensilsCrossed,
  Gym: Dumbbell,
  'Study Hall': BookOpen,
  Laundry: Shirt,
};

const HostelCard: React.FC<HostelCardProps> = ({ hostel }) => {
  return (
    <Card className="group hover:shadow-floating transition-all duration-300 overflow-hidden bg-card border-sage-light/50 hover:border-primary/30">
      <div className="relative">
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={hostel.image}
            alt={hostel.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          
          {/* Distance Badge */}
          {hostel.distance && (
            <Badge className="absolute top-4 left-4 bg-white/90 text-foreground hover:bg-white">
              {hostel.distance}
            </Badge>
          )}
          
          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-white/90 hover:bg-white text-foreground rounded-full"
          >
            <Heart className={`w-4 h-4 ${hostel.isFavorite ? 'fill-destructive text-destructive' : ''}`} />
          </Button>
          
          {/* Price */}
          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-xl">
            <span className="text-lg font-bold text-primary">${hostel.price}</span>
            <span className="text-sm text-muted-foreground">/night</span>
          </div>
        </div>

        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                {hostel.name}
              </h3>
              <div className="flex items-center text-muted-foreground mt-1">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="text-sm">{hostel.location}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-1 bg-sage-light/50 px-2 py-1 rounded-lg">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium text-sm">{hostel.rating}</span>
              <span className="text-muted-foreground text-sm">({hostel.reviewCount})</span>
            </div>
          </div>

          {/* Amenities */}
          <div className="flex flex-wrap gap-2 mb-4">
            {hostel.amenities.slice(0, 4).map((amenity) => {
              const Icon = amenityIcons[amenity as keyof typeof amenityIcons];
              return (
                <div
                  key={amenity}
                  className="flex items-center space-x-1 bg-sage-light/30 px-3 py-1 rounded-full text-sm text-muted-foreground"
                >
                  {Icon && <Icon className="w-3 h-3" />}
                  <span>{amenity}</span>
                </div>
              );
            })}
            {hostel.amenities.length > 4 && (
              <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                +{hostel.amenities.length - 4} more
              </Badge>
            )}
          </div>

          {/* Book Button 
          <Button 
            className="w-full bg-gradient-primary hover:shadow-card transition-all duration-300"
          >
            Book Now
          </Button>*/}
          <Link to={`/hostel/${hostel.id}`} className="w-full block mt-3">
          <Button className="w-full bg-gradient-primary hover:shadow-card transition-all duration-300">
            Book Now
          </Button>
        </Link>
        </CardContent>
      </div>
    </Card>
  );
};

export default HostelCard;