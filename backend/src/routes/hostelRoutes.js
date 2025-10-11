// routes/hostelRoutes.js
import express from "express";
import { fetchHostels, addHostel, getHostelById, updateHostel, createVisitRequest, getHostMetrics } from "../controllers/hostelController.js";
import { getReviews, addReview } from "../controllers/reviewController.js";
import { upload } from "../utils/upload.js";
import { requireAuth } from "../middleware/auth.js";
import { markVisitSeen } from "../controllers/visitController.js";
import { markReviewSeen } from "../controllers/reviewController.js";

const router = express.Router();

// GET all hostels
router.get("/", fetchHostels);

// POST add hostel
router.post("/", addHostel);

// Host metrics (public via ownerEmail) and private via JWT
router.get("/host-metrics", getHostMetrics);
router.get("/my-metrics", requireAuth, (req, res, next) => {
  // reuse controller by injecting ownerEmail from JWT
  req.query.ownerEmail = req.user?.email;
  return getHostMetrics(req, res, next);
});

// POST upload hostel images
router.post("/upload", upload.array("photos", 10), (req, res) => {
  try {
    const files = (req.files || []).map((f) => f.filename);
    const base = `${req.protocol}://${req.get("host")}`;
    const urls = files.map((name) => `${base}/uploads/${name}`);
    res.status(201).json({ message: "Uploaded", files: urls });
  } catch (e) {
    res.status(500).json({ message: "Upload failed", error: e.message });
  }
});

// GET single hostel
router.get("/:id", getHostelById);

// POST create visit request
router.post("/:id/visit", createVisitRequest);
router.post("/:id/visits/:visitId/seen", requireAuth, markVisitSeen);

// Reviews
router.get("/:id/reviews", getReviews);
router.post("/:id/reviews", addReview);
router.post("/:id/reviews/:reviewId/seen", requireAuth, markReviewSeen);

// PUT update hostel
router.put("/:id", updateHostel);

export default router;
