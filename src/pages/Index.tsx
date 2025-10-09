import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import HostelGrid from '@/components/HostelGrid';
import ReviewsSection from '@/components/ReviewsSection';
import Footer from '@/components/Footer';

const Index = () => {
  // Sample reviews data
  const sampleReviews = [
    {
      id: '1',
      userName: 'Sarah Johnson',
      rating: 5,
      comment: 'Amazing experience! The hostel was clean, staff was friendly, and I met incredible people from around the world.',
      date: '2 weeks ago'
    },
    {
      id: '2',
      userName: 'Mike Chen',
      rating: 4,
      comment: 'Great location and facilities. The kitchen was well-equipped and the common areas were perfect for socializing.',
      date: '1 month ago'
    },
    {
      id: '3',
      userName: 'Emma Wilson',
      rating: 5,
      comment: 'Perfect for budget travelers! Clean rooms, comfortable beds, and an amazing community atmosphere.',
      date: '3 weeks ago'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <HostelGrid />
      
      {/* Reviews Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-medium text-foreground mb-4">
            What Travelers Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real experiences from real travelers who've stayed at hostels through Bunker
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <ReviewsSection 
            reviews={sampleReviews}
            overallRating={4.7}
            totalReviews={1247}
          />
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Index;
