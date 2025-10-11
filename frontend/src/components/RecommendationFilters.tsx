import React, { useState } from "react";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface RecommendationFiltersProps {
  onFiltersChange: (filters: {
    location: string;
    amenities: string[];
    maxPrice: number;
  }) => void;
  isLoading?: boolean;
}

const amenityOptions = [
  "WiFi",
  "Kitchen",
  "Gym",
  "Study Hall",
  "Laundry",
  "Common Area",
  "Pool",
  "Rooftop"
];

const RecommendationFilters: React.FC<RecommendationFiltersProps> = ({
  onFiltersChange,
  isLoading = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [location, setLocation] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState([100]);

  const handleAmenityToggle = (amenity: string) => {
    const newAmenities = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter(a => a !== amenity)
      : [...selectedAmenities, amenity];
    setSelectedAmenities(newAmenities);
    onFiltersChange({ location, amenities: newAmenities, maxPrice: maxPrice[0] });
  };

  const handleLocationChange = (value: string) => {
    setLocation(value);
    onFiltersChange({ location: value, amenities: selectedAmenities, maxPrice: maxPrice[0] });
  };

  const handlePriceChange = (value: number[]) => {
    setMaxPrice(value);
    onFiltersChange({ location, amenities: selectedAmenities, maxPrice: value[0] });
  };

  const clearFilters = () => {
    setLocation("");
    setSelectedAmenities([]);
    setMaxPrice([100]);
    onFiltersChange({ location: "", amenities: [], maxPrice: 100 });
  };

  const hasActiveFilters = location || selectedAmenities.length > 0 || maxPrice[0] < 100;

  return (
    <Card className="mb-6 border-sage-light/50">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            className="w-full justify-between p-4 h-auto hover:bg-sage-light/30"
            disabled={isLoading}
          >
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              <span className="font-medium">Filter Recommendations</span>
              {hasActiveFilters && (
                <Badge variant="secondary" className="ml-2">
                  {selectedAmenities.length + (location ? 1 : 0) + (maxPrice[0] < 100 ? 1 : 0)} active
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    clearFilters();
                  }}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="w-4 h-4 mr-1" />
                  Clear
                </Button>
              )}
            </div>
          </Button>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Location Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Location</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="City or area"
                    value={location}
                    onChange={(e) => handleLocationChange(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Price Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Max Price: ${maxPrice[0]}/night
                </label>
                <Slider
                  value={maxPrice}
                  onValueChange={handlePriceChange}
                  max={200}
                  min={20}
                  step={5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>$20</span>
                  <span>$200</span>
                </div>
              </div>

              {/* Amenities Filter */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Amenities</label>
                <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                  {amenityOptions.map((amenity) => (
                    <div key={amenity} className="flex items-center space-x-2">
                      <Checkbox
                        id={amenity}
                        checked={selectedAmenities.includes(amenity)}
                        onCheckedChange={() => handleAmenityToggle(amenity)}
                      />
                      <label
                        htmlFor={amenity}
                        className="text-sm text-muted-foreground cursor-pointer"
                      >
                        {amenity}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Filters Display */}
            {hasActiveFilters && (
              <div className="mt-4 pt-4 border-t border-sage-light/30">
                <div className="flex flex-wrap gap-2">
                  {location && (
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      📍 {location}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-1 h-auto p-0 hover:bg-transparent"
                        onClick={() => handleLocationChange("")}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </Badge>
                  )}
                  {selectedAmenities.map((amenity) => (
                    <Badge key={amenity} variant="secondary" className="bg-primary/10 text-primary">
                      ✓ {amenity}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-1 h-auto p-0 hover:bg-transparent"
                        onClick={() => handleAmenityToggle(amenity)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </Badge>
                  ))}
                  {maxPrice[0] < 100 && (
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      💰 ≤ ${maxPrice[0]}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-1 h-auto p-0 hover:bg-transparent"
                        onClick={() => handlePriceChange([100])}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
};

export default RecommendationFilters;
