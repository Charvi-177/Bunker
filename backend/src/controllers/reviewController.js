import Review from "../models/Review.js";
import Hostel from "../models/hostelModel.js";
import mongoose from "mongoose";

export const getReviews = async (req, res) => {
  try {
    const { id } = req.params; // hostel id
    const reviews = await Review.find({ hostelId: id }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Error fetching reviews", error: err.message });
  }
};

export const markReviewSeen = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const updated = await Review.findByIdAndUpdate(reviewId, { seen: true }, { new: true });
    if (!updated) return res.status(404).json({ message: 'Review not found' });
    res.json({ message: 'Marked as seen', review: updated });
  } catch (err) {
    res.status(500).json({ message: 'Error marking review seen', error: err.message });
  }
};

export const addReview = async (req, res) => {
  try {
    const { id } = req.params; // hostel id
    const { name, email, rating, comment } = req.body;
    if (!name || !rating) return res.status(400).json({ message: "Missing fields" });
    const hostelObjectId = mongoose.Types.ObjectId.isValid(id) ? new mongoose.Types.ObjectId(id) : id;
    const r = await Review.create({ hostelId: hostelObjectId, name, email, rating: Number(rating), comment });

    // Recompute average rating by fetching all reviews for hostel
    const all = await Review.find({ hostelId: hostelObjectId });
    const avg = all.length ? all.reduce((s, x) => s + (x.rating || 0), 0) / all.length : 0;
    await Hostel.findByIdAndUpdate(hostelObjectId, { rating: Math.round(avg * 10) / 10 });

    res.status(201).json({ message: "Review added", review: r });
  } catch (err) {
    res.status(500).json({ message: "Error adding review", error: err.message });
  }
};
