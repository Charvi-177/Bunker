import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center shadow-card">
                <span className="text-primary-foreground font-medium text-sm">B</span>
              </div>
              <h3 className="text-xl font-medium bg-gradient-primary bg-clip-text text-transparent">
                Bunker
              </h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Discover unique hostel experiences worldwide. Connect with fellow travelers, 
              explore local cultures, and create unforgettable memories in budget-friendly 
              accommodations that feel like home.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Quick Links</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Browse Hostels
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Become a Host
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Help & Support
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Connect With Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">hello@bunker.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">San Francisco, CA</span>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 bg-sage-light/30 rounded-lg hover:bg-sage-light/50 transition-colors">
                <Facebook className="w-4 h-4 text-primary" />
              </a>
              <a href="#" className="p-2 bg-sage-light/30 rounded-lg hover:bg-sage-light/50 transition-colors">
                <Twitter className="w-4 h-4 text-primary" />
              </a>
              <a href="#" className="p-2 bg-sage-light/30 rounded-lg hover:bg-sage-light/50 transition-colors">
                <Instagram className="w-4 h-4 text-primary" />
              </a>
              <a href="#" className="p-2 bg-sage-light/30 rounded-lg hover:bg-sage-light/50 transition-colors">
                <Linkedin className="w-4 h-4 text-primary" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-8 pt-6">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 Bunker. All rights reserved. Made with ♥ for travelers worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;