import tryCatchAsyncMiddleWare from "../middleware/tryCatchAsyncMiddleWare.js";
import BookingModel from "../model/Booking.js";
import TherapistProfileModel from "../model/TherapistProfile.js";
import { STATUS_CODES } from "../utils/statusCodes.js";

// =============================
// 1. Book a therapist
// =============================
const createBooking = tryCatchAsyncMiddleWare(async (req, res) => {
  const { userId, therapistId } = req.body;

  if (!userId || !therapistId) {
    return res
      .status(STATUS_CODES.HTTP_400_BAD_REQUEST)
      .json({ message: "User ID and Therapist ID are required" });
  }

  const therapist = await TherapistProfileModel.findOne({
    userId: therapistId,
  });
  if (!therapist)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Therapist not found" });

  const booking = await BookingModel.create({
    userId,
    therapistId,
    status: "Approval Pending",
  });

  res
    .status(STATUS_CODES.HTTP_201_CREATED)
    .json({ message: "Booking created successfully", booking });
});

// =============================
// 2. Update booking status (Therapist)
// =============================
const updateBookingStatus = tryCatchAsyncMiddleWare(async (req, res) => {
  const { bookingId } = req.params;
  const { status } = req.body;

  const booking = await BookingModel.findByIdAndUpdate(
    bookingId,
    { status },
    { new: true }
  );

  if (!booking)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Booking not found" });

  res
    .status(STATUS_CODES.HTTP_200_OK)
    .json({ message: "Status updated", booking });
});

// =============================
// 3. Complete payment (User)
// =============================
const completePayment = tryCatchAsyncMiddleWare(async (req, res) => {
  const { bookingId } = req.params;

  const booking = await BookingModel.findByIdAndUpdate(
    bookingId,
    { status: "Confirmed" },
    { new: true }
  );

  if (!booking)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Booking not found" });

  res
    .status(STATUS_CODES.HTTP_200_OK)
    .json({ message: "Payment completed", booking });
});

// =============================
// 4. Delete booking
// =============================
const deleteBooking = tryCatchAsyncMiddleWare(async (req, res) => {
  const { bookingId } = req.params;

  const booking = await BookingModel.findByIdAndDelete(bookingId);

  if (!booking)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Booking not found" });

  res
    .status(STATUS_CODES.HTTP_200_OK)
    .json({ message: "Booking deleted successfully" });
});

// =============================
// 5. Reschedule booking
// =============================
const rescheduleBooking = tryCatchAsyncMiddleWare(async (req, res) => {
  const { bookingId } = req.params;
  const { newDateTime } = req.body;

  if (!newDateTime) {
    return res
      .status(STATUS_CODES.HTTP_400_BAD_REQUEST)
      .json({ message: "New date/time is required" });
  }

  const booking = await BookingModel.findByIdAndUpdate(
    bookingId,
    { rescheduledAt: newDateTime, status: "Approval Pending" },
    { new: true }
  );

  if (!booking)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Booking not found" });

  res
    .status(STATUS_CODES.HTTP_200_OK)
    .json({ message: "Booking rescheduled", booking });
});

// =============================
// 6. Cancel booking
// =============================
const cancelBooking = tryCatchAsyncMiddleWare(async (req, res) => {
  const { bookingId } = req.params;

  const booking = await BookingModel.findByIdAndUpdate(
    bookingId,
    { status: "Cancelled" },
    { new: true }
  );

  if (!booking)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Booking not found" });

  res
    .status(STATUS_CODES.HTTP_200_OK)
    .json({ message: "Booking cancelled", booking });
});

// =============================
// 7. Get all bookings by user
// =============================
const getBookingsByUser = tryCatchAsyncMiddleWare(async (req, res) => {
  const { userId } = req.params;

  const bookings = await BookingModel.find({ userId })
    .populate("therapistId", "fullName profilePictureUrl")
    .sort({ createdAt: -1 });

  res.status(STATUS_CODES.HTTP_200_OK).json({
    total: bookings.length,
    bookings,
  });
});

export {
  createBooking,
  updateBookingStatus,
  completePayment,
  deleteBooking,
  rescheduleBooking,
  cancelBooking,
  getBookingsByUser,
};
