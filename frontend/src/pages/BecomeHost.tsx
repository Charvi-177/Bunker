import React, { useState } from 'react';

import { ArrowLeft, Upload, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useNavigate } from 'react-router-dom';
import { addHostel, BASE } from '@/lib/api';

const BecomeHost: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    // Step 1: Host Details
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',

    // Step 2: Hostel Details
    hostelName: '',
    hostelAddress: '',
    city: '',
    country: '',
    description: '',
    totalBeds: '',
    pricePerNight: '',
    amenities: [] as string[],

    // Step 3: Photos
    photos: [] as string[],
    mapsLink: '',
  });
  const [uploading, setUploading] = useState(false);

  const amenitiesList = [
    'Free WiFi', 'Kitchen', 'Laundry', 'Gym', 'Study Hall', 'Common Room',
    'Air Conditioning', 'Heating', 'Security Lockers', 'Breakfast Included',
    'Parking', '24/7 Reception', 'Tours Available', 'Bike Rental'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    try {
      setUploading(true);
      const fd = new FormData();
      Array.from(files).forEach((f) => fd.append('photos', f));
      const res = await fetch(`${BASE}/hostels/upload`, { method: 'POST', body: fd });
      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();
      const urls: string[] = data.files || [];
      setFormData((prev) => ({ ...prev, photos: [...prev.photos, ...urls] }));
    } catch (e) {
      setError('Image upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleAmenityToggle = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setError(null);
      setMessage(null);
      // Prefer email/name from JWT when available
      let ownerEmail = formData.email;
      let ownerName = formData.fullName;
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const payload = JSON.parse(atob(token.split('.')[1] || ''));
          ownerEmail = payload?.email || ownerEmail;
          ownerName = payload?.username || ownerName;
        }
      } catch {}
      const payload = {
        name: formData.hostelName,
        location: `${formData.city}, ${formData.country}`.trim(),
        price: Number(formData.pricePerNight || 0),
        rating: 0,
        amenities: formData.amenities,
        availableBeds: Number(formData.totalBeds || 0),
        description: formData.description,
        ownerName,
        ownerEmail,
        ownerPhone: formData.phone,
        address: formData.address,
        photos: formData.photos,
        mapsLink: formData.mapsLink,
      };
      await addHostel(payload);
      setMessage('Your hostel listing has been submitted.');
      navigate('/');
    } catch (e) {
      setError('Failed to submit hostel. Please try again.');
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="flex items-center space-x-4 mb-8">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/')}
              className="hover:bg-sage-light/50"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-medium text-foreground">List Your Student Hostel</h1>
              <p className="text-muted-foreground">Help students find safe and affordable accommodation near campuses</p>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-sage-light text-muted-foreground'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`w-20 h-0.5 mx-2 ${
                    step < currentStep ? 'bg-primary' : 'bg-sage-light'
                  }`} />
                )}
              </div>
            ))}
          </div>

          <Card className="border-sage-light/50 shadow-card">
            <CardHeader>
              <CardTitle className="font-medium">
                {currentStep === 1 && 'Personal Information'}
                {currentStep === 2 && 'Hostel Details & Location'}
                {currentStep === 3 && 'Photos & Finishing Touches'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {error && <div className="text-red-600 text-sm">{error}</div>}
              {message && <div className="text-green-600 text-sm">{message}</div>}
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="Your address"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        placeholder="Create a password"
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        placeholder="Confirm your password"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Hostel Details */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="hostelName">Hostel Name</Label>
                    <Input
                      id="hostelName"
                      value={formData.hostelName}
                      onChange={(e) => handleInputChange('hostelName', e.target.value)}
                      placeholder="Give your hostel a catchy name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="hostelAddress">Hostel Address</Label>
                    <Input
                      id="hostelAddress"
                      value={formData.hostelAddress}
                      onChange={(e) => handleInputChange('hostelAddress', e.target.value)}
                      placeholder="Street address"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        value={formData.country}
                        onChange={(e) => handleInputChange('country', e.target.value)}
                        placeholder="Country"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="totalBeds">Total Beds</Label>
                      <Input
                        id="totalBeds"
                        type="number"
                        value={formData.totalBeds}
                        onChange={(e) => handleInputChange('totalBeds', e.target.value)}
                        placeholder="Number of beds"
                      />
                    </div>
                    <div>
                      <Label htmlFor="pricePerNight">Price per Month ($)</Label>
                      <Input
                        id="pricePerNight"
                        type="number"
                        value={formData.pricePerNight}
                        onChange={(e) => handleInputChange('pricePerNight', e.target.value)}
                        placeholder="25"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Describe your hostel (safety, study spaces, curfew, transport, etc.)"
                      rows={4}
                    />
                  </div>
                  
                  <div>
                    <Label>Amenities</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      {amenitiesList.map((amenity) => (
                        <div key={amenity} className="flex items-center space-x-2">
                          <Checkbox
                            id={amenity}
                            checked={formData.amenities.includes(amenity)}
                            onCheckedChange={() => handleAmenityToggle(amenity)}
                          />
                          <Label htmlFor={amenity} className="text-sm font-normal">
                            {amenity}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Photos & Map */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <Label>Hostel Photos</Label>
                    <p className="text-sm text-muted-foreground mb-4">
                      Add photo URLs that showcase your hostel's best features
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Input type="file" multiple accept="image/*" onChange={(e) => handlePhotoFiles(e.target.files)} />
                        <Button type="button" variant="secondary" disabled={uploading}>
                          {uploading ? 'Uploading...' : 'Upload'}
                        </Button>
                      </div>
                      <div className="text-xs text-muted-foreground">You can also paste image URLs below (one per line).</div>
                      <Textarea
                        placeholder="One URL per line"
                        rows={4}
                        value={formData.photos.join('\n')}
                        onChange={(e) => setFormData(prev => ({ ...prev, photos: e.target.value.split('\n').map(s => s.trim()).filter(Boolean) }))}
                      />
                      {formData.photos.length > 0 && (
                        <div className="grid grid-cols-2 gap-3 mt-2">
                          {formData.photos.map((url) => (
                            <div key={url} className="relative rounded border p-2">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={url} alt="hostel" className="w-full h-28 object-cover rounded" />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <Label htmlFor="mapsLink">Google Maps Link</Label>
                        <Input id="mapsLink" value={formData.mapsLink} onChange={(e) => handleInputChange('mapsLink', e.target.value)} placeholder="https://maps.google.com/..." />
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">
                      Your hostel listing is almost ready! Review your information and submit when you're happy with everything.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <Button
                  variant="ghost"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="hover:bg-sage-light/50"
                >
                  Previous
                </Button>
                
                {currentStep < 3 ? (
                  <Button onClick={nextStep} className="bg-gradient-primary hover:shadow-floating">
                    Next Step
                  </Button>
                ) : (
                  <Button onClick={handleSubmit} className="bg-gradient-primary hover:shadow-floating">
                    Submit Application
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default BecomeHost;