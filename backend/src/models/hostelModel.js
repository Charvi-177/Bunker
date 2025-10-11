import mongoose from "mongoose";

// Hostel schema
const hostelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  amenities: { type: [String], default: [] },
  availableBeds: { type: Number, default: 0 },
  description: { type: String, default: '' },
  photos: { type: [String], default: [] },
  mapsLink: { type: String },
  lat: { type: Number },
  lng: { type: Number },
  // Encrypted owner/contact fields (AES-GCM base64)
  ownerNameEnc: { type: String },
  ownerEmailEnc: { type: String },
  ownerPhoneEnc: { type: String },
  addressEnc: { type: String },
});

// Create model
const Hostel = mongoose.model("Hostel", hostelSchema);
export default Hostel; // ✅ default export
