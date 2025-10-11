import React, { useEffect, useMemo, useState } from "react";
import { GoogleMap, DirectionsRenderer, useJsApiLoader } from "@react-google-maps/api";

type Props = {
  destination: string; // address string (from maps link or full address)
  height?: string; // e.g. '300px'
};

const containerStyle = { width: "100%", height: "100%" } as const;

const RouteMap: React.FC<Props> = ({ destination, height = "320px" }) => {
  const [origin, setOrigin] = useState<google.maps.LatLngLiteral | null>(null);
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { isLoaded } = useJsApiLoader({
    id: "google-maps-script",
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string,
  });

  useEffect(() => {
    if (!isLoaded) return;
    if (!navigator.geolocation) {
      setError("Geolocation not supported by this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => setError("Location permission denied. Unable to show route."),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, [isLoaded]);

  useEffect(() => {
    if (!isLoaded || !origin || !destination) return;
    const svc = new google.maps.DirectionsService();
    svc.route(
      {
        origin,
        destination, // string address is accepted by Directions API
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (res, status) => {
        if (status === google.maps.DirectionsStatus.OK && res) {
          setDirections(res);
          setError(null);
        } else {
          setError("Could not compute directions.");
        }
      }
    );
  }, [isLoaded, origin, destination]);

  const center = useMemo(() => origin ?? { lat: 0, lng: 0 }, [origin]);

  if (!import.meta.env.VITE_GOOGLE_MAPS_API_KEY) {
    return <div className="text-sm text-destructive">Missing Google Maps API key. Set VITE_GOOGLE_MAPS_API_KEY in .env</div>;
  }

  return (
    <div style={{ width: "100%", height }} className="rounded-lg overflow-hidden border">
      {isLoaded ? (
        <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={origin ? 12 : 2}>
          {directions && <DirectionsRenderer directions={directions} />}
        </GoogleMap>
      ) : (
        <div className="p-3 text-sm text-muted-foreground">Loading map...</div>
      )}
      {error && <div className="p-2 text-xs text-destructive">{error}</div>}
    </div>
  );
};

export default RouteMap;
