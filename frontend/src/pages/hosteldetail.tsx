import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getHostel, postVisit, getReviews as apiGetReviews, addReview as apiAddReview } from '@/lib/api';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, MapPin, Star, Send } from 'lucide-react';
import RouteMapLeaflet from '@/components/RouteMapLeaflet';

const HostelDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [visit, setVisit] = useState({ name: '', email: '', date: '', message: '' });
  const [review, setReview] = useState({ name: '', email: '', rating: 5, comment: '' });

  const { data: hostel, isLoading, isError } = useQuery({
    queryKey: ['hostel', id],
    queryFn: () => getHostel(id as string),
    enabled: !!id,
  });

  const { data: reviews = [], refetch: refetchReviews } = useQuery({
    queryKey: ['hostel-reviews', id],
    queryFn: () => apiGetReviews(id as string),
    enabled: !!id,
  });

  const submitVisit = async () => {
    if (!id) return;
    await postVisit(id, visit);
    setVisit({ name: '', email: '', date: '', message: '' });
    alert('Visit request submitted');
  };

  const submitReview = async () => {
    if (!id) return;
    await apiAddReview(id, review);
    setReview({ name: '', email: '', rating: 5, comment: '' });
    await refetchReviews();
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (isError || !hostel) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Hostel not found</h1>
        <Link to="/" className="text-primary hover:underline">Back to home</Link>
      </div>
    </div>
  );

  const photos = hostel.photos && hostel.photos.length ? hostel.photos : [];
  const destination = hostel.address || hostel.mapsLink || hostel.location;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-6 py-4 border-b">
        <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to search
        </Link>
      </div>

      {/* Hero Carousel */}
      <div className="relative h-96 overflow-hidden">
        {photos.length > 0 ? (
          <Carousel className="h-full">
            <CarouselContent className="h-full">
              {photos.slice(0, 10).map((src) => (
                <CarouselItem key={src} className="h-96">
                  {/* eslint-disable-next-line jsx-a11y/alt-text */}
                  <img src={src} className="w-full h-full object-cover" />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        ) : (
          <div className="h-full w-full bg-muted" />
        )}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-4xl font-bold mb-2">{hostel.name}</h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center"><MapPin className="w-5 h-5 mr-1" />{hostel.location}</div>
            <div className="flex items-center"><Star className="w-5 h-5 mr-1 fill-yellow-400 text-yellow-400" />{hostel.rating ?? 0}</div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">About this hostel</h2>
              <p className="text-muted-foreground leading-relaxed">{hostel.description}</p>
            </section>

            {/* Gallery */}
            {photos.length > 1 && (
              <section>
                <h2 className="text-2xl font-semibold mb-4">Photos</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {photos.map((src) => (
                    <img key={src} src={src} alt="hostel" className="w-full h-40 object-cover rounded" />
                  ))}
                </div>
              </section>
            )}

            {/* Amenities */}
          {hostel.amenities && hostel.amenities.length > 0 && (
            <section>
              <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
              <div className="flex flex-wrap gap-2">
                {hostel.amenities.map((a) => (
                  <span key={a} className="px-3 py-1 bg-accent rounded-full text-sm">{a}</span>
                ))}
              </div>
            </section>
          )}

            {/* Reviews */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Ratings & Reviews</h2>
              <div className="space-y-3 mb-4">
                <Input placeholder="Your name" value={review.name} onChange={(e) => setReview({ ...review, name: e.target.value })} />
                <Input placeholder="Your email" type="email" value={review.email} onChange={(e) => setReview({ ...review, email: e.target.value })} />
                <div className="flex items-center gap-3">
                  <label className="text-sm text-muted-foreground">Rating</label>
                  <select className="border rounded px-2 py-1" value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}>
                    {[1,2,3,4,5].map(n => (<option key={n} value={n}>{n}</option>))}
                  </select>
                </div>
                <Textarea placeholder="Comment (optional)" value={review.comment} onChange={(e) => setReview({ ...review, comment: e.target.value })} />
                <Button onClick={submitReview} className="w-full">Submit Rating</Button>
              </div>
              <div className="space-y-3">
                {reviews.map((r) => (
                  <div key={r._id} className="rounded border p-3">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{r.name} <span className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleDateString()}</span></div>
                      <div className="text-sm">{Array.from({length: r.rating}).map((_,i)=>'⭐').join('')} ({r.rating}/5)</div>
                    </div>
                    {r.comment && <div className="text-sm text-muted-foreground mt-1">{r.comment}</div>}
                  </div>
                ))}
                {reviews.length === 0 && <div className="text-sm text-muted-foreground">No reviews yet.</div>}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-primary mb-1">${hostel.price}</div>
                  <div className="text-muted-foreground">per month</div>
                </div>
                <div className="space-y-3">
                  <Input placeholder="Your name" value={visit.name} onChange={(e) => setVisit({ ...visit, name: e.target.value })} />
                  <Input placeholder="Your email" type="email" value={visit.email} onChange={(e) => setVisit({ ...visit, email: e.target.value })} />
                  <Input placeholder="Preferred date" type="date" value={visit.date} onChange={(e) => setVisit({ ...visit, date: e.target.value })} />
                  <Textarea placeholder="Message (optional)" value={visit.message} onChange={(e) => setVisit({ ...visit, message: e.target.value })} />
                  <Button className="w-full btn-primary" onClick={submitVisit}><Send className="w-4 h-4 mr-2" />Request a visit</Button>
                  <Button className="w-full btn-primary mt-2" onClick={() => navigate(`/book/${id}`, { state: { hostel } })}>Book & pay now</Button>
                </div>
              </div>

              {/* Host & Contact Info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border">
                <h3 className="font-semibold mb-4">Host contact</h3>
                <div className="space-y-2 text-sm">
                  <div><strong>Name:</strong> <span className="text-muted-foreground">{hostel.ownerName || '-'}</span></div>
                  <div><strong>Email:</strong> <span className="text-muted-foreground">{hostel.ownerEmail || '-'}</span></div>
                  <div><strong>Phone:</strong> <span className="text-muted-foreground">{hostel.ownerPhone || '-'}</span></div>
                  <div><strong>Address:</strong> <span className="text-muted-foreground">{hostel.address || '-'}</span></div>
                </div>
              </div>

              {/* Directions */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border">
                <h3 className="font-semibold mb-4">How to get there</h3>
                <p className="text-sm text-muted-foreground mb-3">Route from your current location to this hostel.</p>
                <RouteMapLeaflet destination={destination} height="280px" />
                <div className="text-xs text-muted-foreground mt-2">Enable location access in your browser to view directions.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostelDetail;