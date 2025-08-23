import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, Wifi, Car, Coffee, Utensils, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
//import hostel1 from '@/assets/hostel-1.jpg';
//import hostel2 from '@/assets/hostel-2.jpg';
//import hostel3 from '@/assets/hostel-3.jpg';

const hostels: Record<'1' | '2' | '3', {
  id: number;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  amenities: string[];
  description: string;
  fullAddress: string;
  checkIn: string;
  checkOut: string;
  policies: string[];
}> = {
  1: {
    id: 1,
    name: 'Green Leaf Hostel',
    location: 'Barcelona, Spain',
    price: 28,
    rating: 4.8,
    reviews: 324,
    //image: hostel1,
    amenities: ['wifi', 'kitchen', 'laundry', 'gym', 'study', 'cafe'],
    description: 'Welcome to Green Leaf Hostel, a modern and eco-friendly accommodation in the heart of Barcelona. Our hostel features a beautiful rooftop terrace with panoramic city views, perfect for socializing with fellow travelers. We offer comfortable dormitory rooms and private rooms, all equipped with modern amenities. Our common areas include a fully equipped kitchen, lounge area with games, and a study space for digital nomads.',
    fullAddress: 'Carrer de Pelai, 50, 08001 Barcelona, Spain',
    checkIn: '15:00',
    checkOut: '11:00',
    policies: ['No smoking indoors', 'Quiet hours: 10 PM - 8 AM', 'Valid ID required at check-in']
  },
  2: {
    id: 2,
    name: 'Urban Backpackers',
    location: 'Amsterdam, Netherlands',
    price: 35,
    rating: 4.6,
    reviews: 187,
    //image: hostel2,
    amenities: ['wifi', 'kitchen', 'parking', 'cafe', 'laundry'],
    description: 'Urban Backpackers offers a unique Amsterdam experience in a historic canal house. Located in the vibrant Jordaan district, you\'ll be within walking distance of major attractions, cozy cafes, and local markets. Our hostel combines traditional Dutch charm with modern comfort, featuring bike rentals to explore the city like a local.',
    fullAddress: 'Prinsengracht 123, 1015 DX Amsterdam, Netherlands',
    checkIn: '14:00',
    checkOut: '11:00',
    policies: ['18+ only', 'Bicycle storage available', 'Common areas close at midnight']
  },
  3: {
    id: 3,
    name: 'City View Hostel',
    location: 'Berlin, Germany',
    price: 22,
    rating: 4.7,
    reviews: 256,
    amenities: ['wifi', 'kitchen', 'study', 'laundry', 'gym'],
    description: 'Housed in a beautifully restored 19th-century building, City View Hostel offers stunning views of Berlin\'s skyline. Our hostel is perfectly located near Museum Island and Alexanderplatz, making it an ideal base for exploring the city\'s rich history and vibrant culture. We cater especially to long-term travelers and digital nomads with dedicated workspaces.',
    fullAddress: 'Alexanderstraße 7, 10178 Berlin, Germany',
    checkIn: '15:00',
    checkOut: '10:00',
    policies: ['Co-working space available 24/7', 'Lockers in all rooms', 'Free walking tours']
  }
};

const amenityIcons = {
  wifi: { icon: <Wifi className="w-5 h-5" />, label: 'Free WiFi' },
  kitchen: { icon: <Utensils className="w-5 h-5" />, label: 'Shared Kitchen' },
  parking: { icon: <Car className="w-5 h-5" />, label: 'Parking' },
  cafe: { icon: <Coffee className="w-5 h-5" />, label: 'Cafe' },
  laundry: { icon: <span className="text-lg">👕</span>, label: 'Laundry' },
  gym: { icon: <span className="text-lg">💪</span>, label: 'Gym' },
  study: { icon: <span className="text-lg">📚</span>, label: 'Study Hall' },
};

const reviews = [
  {
    id: 1,
    user: 'Sarah M.',
    avatar: '/placeholder.svg',
    rating: 5,
    date: '2 days ago',
    comment: 'Amazing hostel! The staff was incredibly friendly and the location is perfect. The rooftop terrace is a great place to meet other travelers.'
  },
  {
    id: 2,
    user: 'Mike Chen',
    avatar: '/placeholder.svg',
    rating: 4,
    date: '1 week ago',
    comment: 'Clean facilities and great atmosphere. The kitchen is well-equipped and the WiFi is fast. Would definitely stay here again!'
  },
  {
    id: 3,
    user: 'Emma Johnson',
    avatar: '/placeholder.svg',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Perfect for solo travelers! I made so many friends here. The beds are comfortable and the lockers are spacious.'
  }
];

const HostelDetail = () => {
  const { id } = useParams();
  const [newComment, setNewComment] = useState('');
  
  const hostelId = id as '1' | '2' | '3';
  const hostel = hostels[hostelId];

  if (!hostel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Hostel not found</h1>
          <Link to="/" className="text-primary hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      // Here you would typically submit to an API
      console.log('New comment:', newComment);
      setNewComment('');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="px-6 py-4 border-b">
        <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to search
        </Link>
      </div>

      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={hostel.image}
          alt={hostel.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-4xl font-bold mb-2">{hostel.name}</h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-1" />
              {hostel.location}
            </div>
            <div className="flex items-center">
              <Star className="w-5 h-5 mr-1 fill-yellow-400 text-yellow-400" />
              {hostel.rating} ({hostel.reviews} reviews)
            </div>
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

            {/* Amenities */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {hostel.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center space-x-3 p-3 bg-accent rounded-lg">
                    <div className="text-accent-foreground">
                      {amenityIcons[amenity as keyof typeof amenityIcons].icon}
                    </div>
                    <span className="text-accent-foreground font-medium">
                      {amenityIcons[amenity as keyof typeof amenityIcons].label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Reviews */}
            <section>
              <h2 className="text-2xl font-semibold mb-6">Reviews</h2>
              
              {/* Add Review */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border mb-6">
                <h3 className="font-semibold mb-4">Leave a review</h3>
                <Textarea
                  placeholder="Share your experience..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="mb-4 rounded-xl"
                />
                <Button onClick={handleSubmitComment} className="btn-primary">
                  <Send className="w-4 h-4 mr-2" />
                  Post Review
                </Button>
              </div>

              {/* Reviews List */}
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-white rounded-2xl p-6 shadow-sm border">
                    <div className="flex items-start space-x-4">
                      <Avatar>
                        <AvatarImage src={review.avatar} />
                        <AvatarFallback>{review.user.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{review.user}</h4>
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                        <div className="flex items-center mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              {/* Booking Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border mb-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-primary mb-1">€{hostel.price}</div>
                  <div className="text-muted-foreground">per night</div>
                </div>
                <Button className="w-full btn-primary mb-4">Book Now</Button>
                <Button className="w-full btn-secondary">Save to Wishlist</Button>
              </div>

              {/* Hostel Info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border">
                <h3 className="font-semibold mb-4">Hostel Information</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <strong>Address:</strong>
                    <p className="text-muted-foreground">{hostel.fullAddress}</p>
                  </div>
                  <div>
                    <strong>Check-in:</strong> {hostel.checkIn}
                  </div>
                  <div>
                    <strong>Check-out:</strong> {hostel.checkOut}
                  </div>
                  <div>
                    <strong>House Rules:</strong>
                    <ul className="text-muted-foreground mt-1 space-y-1">
                      {hostel.policies.map((policy, index) => (
                        <li key={index}>• {policy}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostelDetail;