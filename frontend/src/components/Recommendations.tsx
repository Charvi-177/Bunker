import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import HostelCard from "@/components/HostelCard";
import RecommendationFilters from "@/components/RecommendationFilters";
import { Skeleton } from "@/components/ui/skeleton";
import { BASE } from "@/lib/api";

type Hostel = {
  _id: string;
  name: string;
  location: string;
  price: number;
  rating?: number;
  amenities?: string[];
  availableBeds?: number;
};

async function fetchRecommendations(params: {
  location?: string;
  amenities?: string[];
  maxPrice?: number;
}) {
  const searchParams = new URLSearchParams();
  if (params.location) searchParams.set("location", params.location);
  if (params.maxPrice) searchParams.set("maxPrice", String(params.maxPrice));
  if (params.amenities?.length)
    searchParams.set("amenities", params.amenities.join(","));

  const res = await fetch(`${BASE}/recommendations?${searchParams.toString()}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to load recommendations");
  const data = await res.json();
  return data.items as Hostel[];
}

interface RecommendationsProps {
  location?: string;
  amenities?: string[];
  maxPrice?: number;
}

const Recommendations: React.FC<RecommendationsProps> = ({
  location: initialLocation = "",
  amenities: initialAmenities = [],
  maxPrice: initialMaxPrice = 100,
}) => {
  const [filters, setFilters] = useState({
    location: initialLocation,
    amenities: initialAmenities,
    maxPrice: initialMaxPrice,
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: [
      "recommendations",
      {
        location: filters.location,
        amenities: filters.amenities,
        maxPrice: filters.maxPrice,
      },
    ],
    queryFn: () => fetchRecommendations(filters),
  });

  const handleFiltersChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  const filteredData = useMemo(() => {
    if (!data) return [];
    return data;
  }, [data]);

  return (
    <section className="container mx-auto px-4 py-14">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-semibold text-foreground">Recommended for you</h2>
          <p className="text-muted-foreground">Based on your preferences and what other travelers loved</p>
        </div>
      </div>

      {/* Filter Component */}
      <RecommendationFilters
        onFiltersChange={handleFiltersChange}
        isLoading={isLoading}
      />

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl border p-4">
              <Skeleton className="h-40 w-full rounded-xl mb-4" />
              <Skeleton className="h-6 w-2/3 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="text-red-500">Could not load recommendations.</div>
      )}

      {filteredData && filteredData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredData.map((h) => {
            const image = "/placeholder.svg"; // fallback image from public
            return (
              <HostelCard
                key={h._id}
                hostel={{
                  id: h._id,
                  name: h.name,
                  location: h.location,
                  price: h.price,
                  rating: h.rating || 0,
                  reviewCount: 0,
                  image,
                  amenities: h.amenities || [],
                }}
              />
            );
          })}
        </motion.div>
      )}

      {filteredData && filteredData.length === 0 && (
        <div className="text-muted-foreground text-center py-12">
          <p className="text-lg mb-2">No hostels match your current filters</p>
          <p className="text-sm">Try adjusting your location, price range, or amenities</p>
        </div>
      )}
    </section>
  );
};

export default Recommendations;
