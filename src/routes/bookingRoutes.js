// routes/bookingRoutes.js
import express from "express";
import {
  createBooking,
  updateBookingStatus,
  completePayment,
  deleteBooking,
  rescheduleBooking,
  cancelBooking,
  getBookingsByUser,
} from "../controller/bookingController.js";

import {
  isLoginUser,
  isUser,
  isVerified,
} from "../middleware/authenticationMiddleWare.js";

const router = express.Router();

// =============================
// Booking Routes
// =============================

// Create a booking
router.post("/create", isUser, isVerified, isLoginUser, createBooking);

// Therapist updates status
router.patch(
  "/status/:bookingId",
  isUser,
  isVerified,
  isLoginUser,
  updateBookingStatus
);

// User completes payment
router.patch(
  "/complete-payment/:bookingId",
  isUser,
  isVerified,
  isLoginUser,
  completePayment
);

// Delete a booking
router.delete(
  "/delete/:bookingId",
  isUser,
  isVerified,
  isLoginUser,
  deleteBooking
);

// Reschedule booking
router.patch(
  "/reschedule/:bookingId",
  isUser,
  isVerified,
  isLoginUser,
  rescheduleBooking
);

// Cancel booking
router.patch(
  "/cancel/:bookingId",
  isUser,
  isVerified,
  isLoginUser,
  cancelBooking
);

// Get all bookings by user
router.get("/user/:userId", isUser, isVerified, isLoginUser, getBookingsByUser);

export default router;
