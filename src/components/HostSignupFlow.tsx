import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Upload, MapPin, Star, User, Mail, Lock, Home, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

interface HostSignupFlowProps {
  isOpen: boolean;
  onClose: () => void;
}

const HostSignupFlow: React.FC<HostSignupFlowProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [hostData, setHostData] = useState({
    // Step 1: Host Details
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    
    // Step 2: Hostel Details
    hostelName: '',
    address: '',
    city: '',
    country: '',
    description: '',
    totalBeds: '',
    pricePerNight: '',
    amenities: [] as string[],
    
    // Step 3: Photos
    photos: [] as File[],
  });

  const amenitiesList = [
    'WiFi', 'Kitchen', 'Laundry', 'Study Hall', 'Gym', 'Parking', 
    'Air Conditioning', 'Heating', 'Lockers', 'Common Room', 
    'Rooftop Access', 'Breakfast Included'
  ];

  const handleAmenityToggle = (amenity: string) => {
    setHostData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleFileUpload = (files: FileList | null) => {
    if (files) {
      setHostData(prev => ({
        ...prev,
        photos: [...prev.photos, ...Array.from(files)]
      }));
    }
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-3xl shadow-floating max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-sage-light p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Become a Host
            </h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              ✕
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="flex items-center space-x-2 mt-4">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step
                      ? 'bg-gradient-primary text-primary-foreground'
                      : 'bg-sage-light text-muted-foreground'
                  }`}
                >
                  {step}
                </div>
                {step < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 rounded ${
                      currentStep > step ? 'bg-primary' : 'bg-sage-light'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-2 text-sm text-muted-foreground">
            Step {currentStep} of 3: {
              currentStep === 1 ? 'Personal Information' :
              currentStep === 2 ? 'Hostel Details' : 'Upload Photos'
            }
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {currentStep === 1 && (
            <Card className="border-sage-light">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2 text-primary" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={hostData.firstName}
                      onChange={(e) => setHostData(prev => ({ ...prev, firstName: e.target.value }))}
                      className="border-sage-light focus:border-primary"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={hostData.lastName}
                      onChange={(e) => setHostData(prev => ({ ...prev, lastName: e.target.value }))}
                      className="border-sage-light focus:border-primary"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={hostData.email}
                      onChange={(e) => setHostData(prev => ({ ...prev, email: e.target.value }))}
                      className="pl-10 border-sage-light focus:border-primary"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={hostData.phone}
                    onChange={(e) => setHostData(prev => ({ ...prev, phone: e.target.value }))}
                    className="border-sage-light focus:border-primary"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="password"
                        type="password"
                        value={hostData.password}
                        onChange={(e) => setHostData(prev => ({ ...prev, password: e.target.value }))}
                        className="pl-10 border-sage-light focus:border-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={hostData.confirmPassword}
                        onChange={(e) => setHostData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        className="pl-10 border-sage-light focus:border-primary"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <Card className="border-sage-light">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Home className="w-5 h-5 mr-2 text-primary" />
                  Hostel Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="hostelName">Hostel Name</Label>
                  <Input
                    id="hostelName"
                    value={hostData.hostelName}
                    onChange={(e) => setHostData(prev => ({ ...prev, hostelName: e.target.value }))}
                    className="border-sage-light focus:border-primary"
                  />
                </div>
                
                <div>
                  <Label htmlFor="address">Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="address"
                      value={hostData.address}
                      onChange={(e) => setHostData(prev => ({ ...prev, address: e.target.value }))}
                      className="pl-10 border-sage-light focus:border-primary"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={hostData.city}
                      onChange={(e) => setHostData(prev => ({ ...prev, city: e.target.value }))}
                      className="border-sage-light focus:border-primary"
                    />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={hostData.country}
                      onChange={(e) => setHostData(prev => ({ ...prev, country: e.target.value }))}
                      className="border-sage-light focus:border-primary"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="totalBeds">Total Beds</Label>
                    <Input
                      id="totalBeds"
                      type="number"
                      value={hostData.totalBeds}
                      onChange={(e) => setHostData(prev => ({ ...prev, totalBeds: e.target.value }))}
                      className="border-sage-light focus:border-primary"
                    />
                  </div>
                  <div>
                    <Label htmlFor="pricePerNight">Price per Night ($)</Label>
                    <Input
                      id="pricePerNight"
                      type="number"
                      value={hostData.pricePerNight}
                      onChange={(e) => setHostData(prev => ({ ...prev, pricePerNight: e.target.value }))}
                      className="border-sage-light focus:border-primary"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={hostData.description}
                    onChange={(e) => setHostData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe your hostel, its atmosphere, and what makes it special..."
                    className="border-sage-light focus:border-primary min-h-[100px]"
                  />
                </div>
                
                <div>
                  <Label>Amenities</Label>
                  <div className="grid grid-cols-3 gap-3 mt-2">
                    {amenitiesList.map((amenity) => (
                      <div key={amenity} className="flex items-center space-x-2">
                        <Checkbox
                          id={amenity}
                          checked={hostData.amenities.includes(amenity)}
                          onCheckedChange={() => handleAmenityToggle(amenity)}
                          className="border-sage-light data-[state=checked]:bg-primary"
                        />
                        <Label htmlFor={amenity} className="text-sm">{amenity}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 3 && (
            <Card className="border-sage-light">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Camera className="w-5 h-5 mr-2 text-primary" />
                  Upload Photos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-sage-light rounded-2xl p-8 text-center hover:border-primary transition-colors">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Upload hostel photos</h3>
                  <p className="text-muted-foreground mb-4">
                    Add high-quality photos to showcase your hostel. First photo will be the main image.
                  </p>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e.target.files)}
                    className="hidden"
                    id="photo-upload"
                  />
                  <Label
                    htmlFor="photo-upload"
                    className="inline-block bg-gradient-primary text-primary-foreground px-6 py-3 rounded-2xl cursor-pointer hover:shadow-card transition-all duration-300"
                  >
                    Choose Photos
                  </Label>
                </div>
                
                {hostData.photos.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-3">Uploaded Photos ({hostData.photos.length})</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {hostData.photos.map((photo, index) => (
                        <div key={index} className="relative aspect-square bg-sage-light rounded-lg overflow-hidden">
                          <img
                            src={URL.createObjectURL(photo)}
                            alt={`Upload ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                          {index === 0 && (
                            <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs">
                              Main
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-card border-t border-sage-light p-6 rounded-b-3xl">
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="border-sage-light hover:bg-sage-light/50"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            {currentStep < 3 ? (
              <Button
                onClick={nextStep}
                className="bg-gradient-primary hover:shadow-floating transition-all duration-300"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={() => {
                  // Handle final submission
                  console.log('Host signup completed:', hostData);
                  onClose();
                }}
                className="bg-gradient-primary hover:shadow-floating transition-all duration-300"
              >
                Complete Registration
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostSignupFlow;