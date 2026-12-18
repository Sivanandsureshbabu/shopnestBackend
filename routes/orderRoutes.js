import express from "express";

import {
  createOrder,
  getMyOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Logged-in users
router.post("/", authMiddleware, createOrder);

router.get("/my", authMiddleware, getMyOrders);

// Admin only
router.put("/:id/status", authMiddleware, adminMiddleware, updateOrderStatus);

export default router;
