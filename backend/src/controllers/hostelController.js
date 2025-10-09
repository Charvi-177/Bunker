import Hostel from "../models/hostelModel.js"; // Now default export works
import { encrypt } from "../utils/crypto.js";

export const fetchHostels = async (req, res) => {
  try {
    const { q, location, minPrice, maxPrice, minRating, amenities } = req.query;
    const filter = {};

    if (q) {
      filter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { location: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
      ];
    }
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (minRating) filter.rating = { $gte: Number(minRating) };
    if (amenities) {
      const list = Array.isArray(amenities) ? amenities : String(amenities).split(',');
      filter.amenities = { $all: list };
    }

    const hostels = await Hostel.find(filter).sort({ rating: -1 });
    res.json(hostels);
  } catch (err) {
    res.status(500).json({ message: "Error fetching hostels", error: err.message });
  }
};

export const addHostel = async (req, res) => {
  try {
    const { name, location, price, rating, amenities, availableBeds, description, ownerName, ownerEmail, ownerPhone, address } = req.body;

    const newHostel = new Hostel({
      name,
      location,
      price,
      rating,
      amenities,
      availableBeds,
      description,
      ownerNameEnc: ownerName ? encrypt(ownerName) : undefined,
      ownerEmailEnc: ownerEmail ? encrypt(ownerEmail) : undefined,
      ownerPhoneEnc: ownerPhone ? encrypt(ownerPhone) : undefined,
      addressEnc: address ? encrypt(address) : undefined,
    });

    await newHostel.save();
    res.status(201).json({ message: "Hostel added successfully", hostel: newHostel });
  } catch (err) {
    res.status(500).json({ message: "Error adding hostel", error: err.message });
  }
};
