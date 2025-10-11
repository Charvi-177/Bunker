import React, { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline, useMap } from "react-leaflet";
import L, { LatLngExpression } from "leaflet";

// Basic marker icon fix for Leaflet with Vite bundling
import "leaflet/dist/leaflet.css";
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon as any;

const containerStyle = { width: "100%", height: "100%" } as const;

type Props = {
  destination: string; // Address string
  height?: string; // e.g. '300px'
};

async function geocode(address: string): Promise<{ lat: number; lng: number } | null> {
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;
    const res = await fetch(url, { headers: { "Accept-Language": "en" } });
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      return { lat: Number(data[0].lat), lng: Number(data[0].lon) };
    }
  } catch {}
  return null;
}

async function getRoute(origin: { lat: number; lng: number }, dest: { lat: number; lng: number }) {
  const url = `https://router.project-osrm.org/route/v1/driving/${origin.lng},${origin.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  const data = await res.json();
  if (data && data.routes && data.routes[0] && data.routes[0].geometry) {
    const coords: [number, number][] = data.routes[0].geometry.coordinates; // [lng,lat]
    return coords.map(([lng, lat]) => [lat, lng]) as LatLngExpression[];
  }
  return [] as LatLngExpression[];
}

const FitBounds: React.FC<{ points: LatLngExpression[] }> = ({ points }) => {
  const map = useMap();
  useEffect(() => {
    if (points.length > 1) {
      const bounds = L.latLngBounds(points as [number, number][]);
      map.fitBounds(bounds, { padding: [20, 20] });
    } else if (points.length === 1) {
      map.setView(points[0] as [number, number], 13);
    }
  }, [points, map]);
  return null;
};

const RouteMapLeaflet: React.FC<Props> = ({ destination, height = "320px" }) => {
  const [origin, setOrigin] = useState<{ lat: number; lng: number } | null>(null);
  const [dest, setDest] = useState<{ lat: number; lng: number } | null>(null);
  const [route, setRoute] = useState<LatLngExpression[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported by this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const o = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setOrigin(o);
      },
      () => setError("Location permission denied. Unable to show route."),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, []);

  useEffect(() => {
    if (!destination) return;
    (async () => {
      const g = await geocode(destination);
      if (!g) setError("Could not find destination on the map.");
      setDest(g);
    })();
  }, [destination]);

  useEffect(() => {
    if (!origin || !dest) return;
    (async () => {
      try {
        const line = await getRoute(origin, dest);
        setRoute(line);
        setError(null);
      } catch {
        setError("Could not compute route. OSRM may be rate-limited.");
      }
    })();
  }, [origin, dest]);

  const center = useMemo<LatLngExpression>(() => origin ? [origin.lat, origin.lng] : [20, 0], [origin]);
  const points = useMemo(() => {
    const arr: LatLngExpression[] = [];
    if (origin) arr.push([origin.lat, origin.lng]);
    if (dest) arr.push([dest.lat, dest.lng]);
    return arr.concat(route);
  }, [origin, dest, route]);

  return (
    <div style={{ width: "100%", height }} className="rounded-lg overflow-hidden border">
      <MapContainer center={center} zoom={origin ? 12 : 2} style={containerStyle} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {origin && <Marker position={[origin.lat, origin.lng]} />}
        {dest && <Marker position={[dest.lat, dest.lng]} />}
        {route.length > 0 && <Polyline positions={route} color="#10b981" weight={5} opacity={0.7} />}
        <FitBounds points={points} />
      </MapContainer>
      {error && <div className="p-2 text-xs text-destructive">{error}</div>}
    </div>
  );
};

export default RouteMapLeaflet;
