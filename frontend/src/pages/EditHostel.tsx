import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getHostel, updateHostel } from "@/lib/api";

const EditHostel: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [availableBeds, setAvailableBeds] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<string>(""); // comma separated
  const [mapsLink, setMapsLink] = useState("");
  const [lat, setLat] = useState<string>("");
  const [lng, setLng] = useState<string>("");

  useEffect(() => {
    const load = async () => {
      if (!id) { setError("Missing hostel id"); setLoading(false); return; }
      try {
        const h = await getHostel(id);
        setName(h.name || "");
        setLocation(h.location || "");
        setPrice(h.price || 0);
        setAvailableBeds(h.availableBeds || 0);
        setDescription((h as any).description || "");
        setPhotos(Array.isArray((h as any).photos) ? (h as any).photos.join(", ") : "");
        setMapsLink((h as any).mapsLink || "");
        setLat(((h as any).lat ?? "").toString());
        setLng(((h as any).lng ?? "").toString());
      } catch (e: any) {
        setError(e?.message || "Failed to load hostel");
      } finally {
        setLoading(false);
      }
    };
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    load();
  }, [id]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    try {
      setError(null);
      setMessage(null);
      const payload: any = {
        name,
        location,
        price: Number(price),
        availableBeds: Number(availableBeds),
        description,
        photos: photos.split(",").map((s) => s.trim()).filter(Boolean),
        mapsLink,
        lat: lat ? Number(lat) : undefined,
        lng: lng ? Number(lng) : undefined,
      };
      await updateHostel(id, payload);
      setMessage("Hostel updated successfully.");
      navigate("/profile");
    } catch (e: any) {
      setError(e?.message || "Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-10">
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle className="text-xl">Edit Hostel</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && <div className="text-muted-foreground">Loading...</div>}
            {!loading && (
              <form onSubmit={onSubmit} className="space-y-4">
                {error && <div className="text-red-600 text-sm">{error}</div>}
                {message && <div className="text-green-600 text-sm">{message}</div>}

                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} required />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price">Price</Label>
                    <Input id="price" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
                  </div>
                  <div>
                    <Label htmlFor="beds">Available Beds</Label>
                    <Input id="beds" type="number" value={availableBeds} onChange={(e) => setAvailableBeds(Number(e.target.value))} />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>

                <div>
                  <Label htmlFor="photos">Photo URLs (comma separated)</Label>
                  <Input id="photos" value={photos} onChange={(e) => setPhotos(e.target.value)} />
                </div>

                <div>
                  <Label htmlFor="mapsLink">Google Maps Link</Label>
                  <Input id="mapsLink" value={mapsLink} onChange={(e) => setMapsLink(e.target.value)} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="lat">Latitude</Label>
                    <Input id="lat" value={lat} onChange={(e) => setLat(e.target.value)} />
                  </div>
                  <div>
                    <Label htmlFor="lng">Longitude</Label>
                    <Input id="lng" value={lng} onChange={(e) => setLng(e.target.value)} />
                  </div>
                </div>

                <div className="pt-2">
                  <Button type="submit" className="bg-green-600 hover:bg-green-700">Save</Button>
                  <Button type="button" variant="outline" className="ml-2" onClick={() => navigate(-1)}>Cancel</Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default EditHostel;
