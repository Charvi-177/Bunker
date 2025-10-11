import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import HostelGrid from '@/components/HostelGrid';
import Recommendations from '@/components/Recommendations';
import Footer from '@/components/Footer';

const Index = () => {
  

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <HostelGrid />
      <Recommendations />
      
      <Footer />
    </div>
  );
};

export default Index;
