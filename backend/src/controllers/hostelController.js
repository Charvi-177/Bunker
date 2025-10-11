import Hostel from "../models/hostelModel.js"; // Now default export works
import { encrypt, decrypt } from "../utils/crypto.js";
import VisitRequest from "../models/VisitRequest.js";
import Review from "../models/Review.js";

export const fetchHostels = async (req, res) => {
  try {
    const { q, location, minPrice, maxPrice, minRating, amenities, ownerEmail } = req.query;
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
    // NOTE: ownerEmail is stored encrypted with random IV, so equality match won't work.
    // Fetch by other filters first, then filter in-memory by decrypt(ownerEmailEnc).
    const hostelsAll = await Hostel.find(filter).sort({ rating: -1 });
    const hostels = ownerEmail
      ? hostelsAll.filter(h => {
          try {
            const dec = h.ownerEmailEnc ? decrypt(h.ownerEmailEnc) : undefined;
            return dec && dec.toLowerCase() === String(ownerEmail).toLowerCase();
          } catch {
            return false;
          }
        })
      : hostelsAll;
    res.json(hostels);
  } catch (err) {
    res.status(500).json({ message: "Error fetching hostels", error: err.message });
  }
};

export const addHostel = async (req, res) => {
  try {
    const { name, location, price, rating, amenities, availableBeds, description, ownerName, ownerEmail, ownerPhone, address, photos, mapsLink, lat, lng } = req.body;

    const newHostel = new Hostel({
      name,
      location,
      price,
      rating,
      amenities,
      availableBeds,
      description,
      photos: Array.isArray(photos) ? photos : (photos ? [photos] : []),
      mapsLink,
      lat,
      lng,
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

export const getHostelById = async (req, res) => {
  try {
    const { id } = req.params;
    const hostel = await Hostel.findById(id);
    if (!hostel) return res.status(404).json({ message: 'Hostel not found' });
    // Attach decrypted owner/contact fields for client use
    const payload = hostel.toObject();
    try { payload.ownerName = hostel.ownerNameEnc ? decrypt(hostel.ownerNameEnc) : undefined; } catch {}
    try { payload.ownerEmail = hostel.ownerEmailEnc ? decrypt(hostel.ownerEmailEnc) : undefined; } catch {}
    try { payload.ownerPhone = hostel.ownerPhoneEnc ? decrypt(hostel.ownerPhoneEnc) : undefined; } catch {}
    try { payload.address = hostel.addressEnc ? decrypt(hostel.addressEnc) : undefined; } catch {}
    res.json(payload);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching hostel', error: err.message });
  }
};

export const updateHostel = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, price, rating, amenities, availableBeds, description, photos, mapsLink, lat, lng, ownerName, ownerEmail, ownerPhone, address } = req.body;
    const updates = {
      ...(name !== undefined && { name }),
      ...(location !== undefined && { location }),
      ...(price !== undefined && { price }),
      ...(rating !== undefined && { rating }),
      ...(amenities !== undefined && { amenities }),
      ...(availableBeds !== undefined && { availableBeds }),
      ...(description !== undefined && { description }),
      ...(photos !== undefined && { photos: Array.isArray(photos) ? photos : [photos] }),
      ...(mapsLink !== undefined && { mapsLink }),
      ...(lat !== undefined && { lat }),
      ...(lng !== undefined && { lng }),
      ...(ownerName !== undefined && { ownerNameEnc: ownerName ? encrypt(ownerName) : undefined }),
      ...(ownerEmail !== undefined && { ownerEmailEnc: ownerEmail ? encrypt(ownerEmail) : undefined }),
      ...(ownerPhone !== undefined && { ownerPhoneEnc: ownerPhone ? encrypt(ownerPhone) : undefined }),
      ...(address !== undefined && { addressEnc: address ? encrypt(address) : undefined }),
    };
    const updated = await Hostel.findByIdAndUpdate(id, updates, { new: true });
    if (!updated) return res.status(404).json({ message: 'Hostel not found' });
    res.json({ message: 'Hostel updated', hostel: updated });
  } catch (err) {
    res.status(500).json({ message: 'Error updating hostel', error: err.message });
  }
};

export const createVisitRequest = async (req, res) => {
  try {
    const { id } = req.params; // hostel id
    const { name, email, date, message } = req.body;
    if (!name || !email || !date) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    const visit = await VisitRequest.create({
      hostelId: id,
      name,
      email,
      date: new Date(date),
      message,
    });
    res.status(201).json({ message: "Visit request submitted", visit });
  } catch (err) {
    res.status(500).json({ message: 'Error submitting visit request', error: err.message });
  }
};

// Host metrics and notifications by ownerEmail
export const getHostMetrics = async (req, res) => {
  try {
    const { ownerEmail } = req.query;
    if (!ownerEmail) return res.status(400).json({ message: 'ownerEmail is required' });
    
    // Get hostels where ownerEmail matches (case-insensitive)
    const hostels = await Hostel.aggregate([
      {
        $addFields: {
          decryptedEmail: {
            $function: {
              body: function(ownerEmailEnc) {
                try {
                  return decrypt(ownerEmailEnc);
                } catch (e) {
                  return null;
                }
              },
              args: ["$ownerEmailEnc"],
              lang: "js"
            }
          }
        }
      },
      {
        $match: {
          $expr: {
            $eq: [
              { $toLower: "$decryptedEmail" },
              { $toLower: ownerEmail }
            ]
          }
        }
      }
    ]);

    const hostelIds = hostels.map(h => h._id);

    const [reviews, visits] = await Promise.all([
      Review.find({ hostelId: { $in: hostelIds } }).sort({ createdAt: -1 }).limit(50),
      VisitRequest.find({ hostelId: { $in: hostelIds } }).sort({ createdAt: -1 }).limit(50)
    ]);

    const totalReviews = reviews.length;
    const avgRating = totalReviews ? 
      Math.round((reviews.reduce((s, r) => s + (r.rating || 0), 0) / totalReviews) * 10) / 10 : 0;

    const metrics = {
      hostelsCount: hostels.length,
      totalBeds: hostels.reduce((s, h) => s + (h.availableBeds || 0), 0),
      totalReviews,
      avgRating,
    };
    const notifications = { recentReviews: reviews, recentVisits: visits };

    res.json({ metrics, notifications, hostels });
  } catch (err) {
    console.error('Error in getHostMetrics:', err);
    res.status(500).json({ message: 'Error fetching host metrics', error: err.message, stack: err.stack });
  }
};
