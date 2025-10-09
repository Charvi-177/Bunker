// routes/hostelRoutes.js
import express from "express";
import { fetchHostels, addHostel } from "../controllers/hostelController.js";

const router = express.Router();

// GET all hostels
router.get("/", fetchHostels);

// POST add hostel
router.post("/", addHostel);

export default router;
