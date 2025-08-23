import React, { useState } from 'react';
import { Search, Heart, Bell, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
//import HostSignupFlow from './HostSignupFlow';


  

const Header = () => {
  const navigate = useNavigate();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'signin' | 'signup' }>({
    isOpen: false,
    mode: 'signin'
  });
  const [isHostSignupOpen, setIsHostSignupOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border shadow-soft">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-card">
              <span className="text-primary-foreground font-medium text-lg">B</span>
            </div>
            <h1 className="text-2xl font-medium bg-gradient-primary bg-clip-text text-transparent">
              Bunker
            </h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Button variant="ghost" className="hover:bg-sage-light/50 transition-smooth">
              Browse Hostels
            </Button>
            <Button 
              variant="ghost" 
              className="hover:bg-sage-light/50 transition-smooth"
              onClick={() => window.location.href = '/become-host'}
            >
              Become a Host
            </Button>
            <Button variant="ghost" className="hover:bg-sage-light/50 transition-smooth">
              Help
            </Button>
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center relative">
            <div
              className={`relative transition-all duration-300 ease-bounce ${
                isSearchExpanded ? 'w-80' : 'w-12'
              }`}
              onMouseEnter={() => setIsSearchExpanded(true)}
              onMouseLeave={() => setIsSearchExpanded(false)}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-primary rounded-3xl opacity-20 blur-sm"></div>
                <div className="relative bg-card border-2 border-sage-light rounded-3xl shadow-card overflow-hidden">
                  {isSearchExpanded ? (
                    <input
                      type="text"
                      placeholder="Where would you like to stay?"
                      className="w-full px-6 py-3 pr-12 bg-transparent text-foreground placeholder-muted-foreground border-none outline-none"
                    />
                  ) : (
                    <div className="w-12 h-12 flex items-center justify-center">
                      <Search className="w-5 h-5 text-primary" />
                    </div>
                  )}
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <Search className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-sage-light/50 transition-smooth"
            >
              <Heart className="w-5 h-5" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-sage-light/50 transition-smooth"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full"></span>
            </Button>

            <div className="flex items-center space-x-2">
              {/*<Button 
                variant="ghost" 
                className="hover:bg-sage-light/50 transition-smooth"
                onClick={() => setAuthModal({ isOpen: true, mode: 'signin' })}
              >
                Sign In
              </Button>*/}
              <Button 
                variant="ghost" 
                className="hover:bg-sage-light/50 transition-smooth"
                onClick={() => navigate('/signin')}
              >
                Sign In
              </Button>

              {/*<Button 
                className="bg-gradient-primary hover:shadow-floating transition-all duration-300"
                onClick={() => setAuthModal({ isOpen: true, mode: 'signup' })}
              >
                Sign Up
              </Button>*/}
              <Button 
                className="bg-gradient-primary hover:shadow-floating transition-all duration-300"
                onClick={() => navigate('/signup')}
              >
                Sign Up
              </Button>
            </div>

            {/* Mobile Menu */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-sage-light/50 transition-smooth"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Auth Modal 
      <AuthModal
        isOpen={authModal.isOpen}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        mode={authModal.mode}
        onModeChange={(mode) => setAuthModal({ ...authModal, mode })}
      />*/}

      {/* Host Signup Flow 
      <HostSignupFlow
        isOpen={isHostSignupOpen}
        onClose={() => setIsHostSignupOpen(false)}
      />*/}
    </header>
  );
};

export default Header;