import Hostel from "../models/hostelModel.js";

// Mock data for demo when DB is unavailable
const mockHostels = [
  {
    _id: "mock1",
    name: "City Center Backpackers",
    location: "New York, USA",
    price: 45,
    rating: 4.5,
    amenities: ["WiFi", "Kitchen", "Laundry", "Common Area"],
    availableBeds: 12
  },
  {
    _id: "mock2",
    name: "Mountain View Hostel",
    location: "Denver, USA",
    price: 38,
    rating: 4.2,
    amenities: ["WiFi", "Gym", "Study Hall", "Laundry"],
    availableBeds: 8
  },
  {
    _id: "mock3",
    name: "Beachside Bunkers",
    location: "Miami, USA",
    price: 52,
    rating: 4.7,
    amenities: ["WiFi", "Kitchen", "Gym", "Pool"],
    availableBeds: 15
  },
  {
    _id: "mock4",
    name: "Urban Explorer Hub",
    location: "San Francisco, USA",
    price: 48,
    rating: 4.3,
    amenities: ["WiFi", "Study Hall", "Common Area", "Laundry"],
    availableBeds: 6
  },
  {
    _id: "mock5",
    name: "Cozy Corner Hostel",
    location: "Seattle, USA",
    price: 35,
    rating: 4.1,
    amenities: ["WiFi", "Kitchen", "Common Area"],
    availableBeds: 10
  },
  {
    _id: "mock6",
    name: "Adventure Base Camp",
    location: "Portland, USA",
    price: 42,
    rating: 4.4,
    amenities: ["WiFi", "Gym", "Study Hall", "Laundry"],
    availableBeds: 9
  }
];

// Simple content-based recommendations using query params
// GET /api/recommendations?location=...&amenities=wifi,laundry&maxPrice=1500
export const getRecommendations = async (req, res) => {
  try {
    const { location, amenities, maxPrice } = req.query;

    // Try to get real data first
    let results = [];
    try {
      const query = {};
      if (location) {
        query.location = { $regex: new RegExp(location, "i") };
      }
      if (maxPrice) {
        const priceNum = Number(maxPrice);
        if (!Number.isNaN(priceNum)) query.price = { $lte: priceNum };
      }
      if (amenities) {
        const amenityList = String(amenities)
          .split(",")
          .map((a) => a.trim())
          .filter(Boolean);
        if (amenityList.length) {
          query.amenities = { $all: amenityList };
        }
      }
      results = await Hostel.find(query).limit(50);
    } catch (dbError) {
      console.log("Using mock data due to DB connection issues:", dbError.message);
      results = mockHostels;
    }

    // If not enough results, backfill with mock data
    if (results.length < 6) {
      const backfill = mockHostels;
      const map = new Map();
      [...results, ...backfill].forEach((h) => map.set(String(h._id), h));
      results = Array.from(map.values());
    }

    // Score results by simple heuristic: rating, price closeness, amenity matches
    const amenitySet = new Set(
      String(amenities || "")
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean)
    );
    const targetPrice = Number(maxPrice) || null;

    const scored = results.map((h) => {
      let score = 0;
      // Rating weight
      score += (h.rating || 0) * 10;
      // Amenity matches
      if (amenitySet.size && Array.isArray(h.amenities)) {
        const matches = h.amenities.filter((a) => amenitySet.has(String(a).toLowerCase())).length;
        score += matches * 5;
      }
      // Price closeness (prefer under target price)
      if (targetPrice && h.price) {
        const diff = Math.max(0, targetPrice - h.price);
        score += Math.min(20, diff / 50); // small bonus if under budget
      }
      // Availability bonus
      score += Math.min(10, h.availableBeds || 0);
      return { hostel: h, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 12).map((s) => s.hostel);

    res.json({ items: top });
  } catch (err) {
    console.error("recommendations error", err);
    // Fallback to mock data on any error
    res.json({ items: mockHostels.slice(0, 6) });
  }
};
