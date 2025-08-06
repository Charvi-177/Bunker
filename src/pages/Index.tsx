import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import HostelGrid from '@/components/HostelGrid';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <HostelGrid />
    </div>
  );
};

export default Index;
