import tryCatchAsyncMiddleWare from "../middleware/tryCatchAsyncMiddleWare.js";
import { STATUS_CODES } from "../utils/statusCodes.js";
import ReviewModel from "../models/reviewModel.js";
import TherapistProfileModel from "../model/TherapistProfile.js";

// =============================================
// 1. Create a review
// =============================================
const createReview = tryCatchAsyncMiddleWare(async (req, res) => {
  const { userId, therapistId, rating, comment } = req.body;

  if (!userId || !therapistId || !rating || !comment) {
    return res
      .status(STATUS_CODES.HTTP_400_BAD_REQUEST)
      .json({ message: "All fields are required" });
  }

  const review = await ReviewModel.create({
    userId,
    therapistId,
    rating,
    comment,
  });

  // If review is created successfully
  if (review) {
    // 1. Fetch all reviews for this therapist
    const reviews = await ReviewModel.find({ therapistId }).select("rating");

    // 2. Calculate the average rating
    const totalRatings = reviews.reduce((sum, r) => sum + r.rating, 0);
    const averageRating = Number((totalRatings / reviews.length).toFixed(2));

    // 3. Update therapist profile with new rating
    await TherapistProfileModel.findByIdAndUpdate(
      therapistId,
      { averageRating, ratingsCount: reviews.length },
      { new: true }
    );
  }

  res.status(STATUS_CODES.HTTP_201_CREATED).json({
    message: "Review created successfully",
    review,
  });
});

// =============================================
// 2. Get all reviews for a therapist
// =============================================
const getReviewsByTherapist = tryCatchAsyncMiddleWare(async (req, res) => {
  const { therapistId } = req.params;

  const reviews = await ReviewModel.find({ TherapistId: therapistId })
    .populate("userId", "fullName profilePictureUrl")
    .sort({ createdAt: -1 });

  res.status(STATUS_CODES.HTTP_200_OK).json({ reviews });
});

// =============================================
// 3. Update a review
// =============================================
const updateReview = tryCatchAsyncMiddleWare(async (req, res) => {
  const { reviewId } = req.params;
  const updates = req.body;

  const review = await ReviewModel.findByIdAndUpdate(reviewId, updates, {
    new: true,
  });

  if (!review)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Review not found" });

  res.status(STATUS_CODES.HTTP_200_OK).json({
    message: "Review updated successfully",
    review,
  });
});

// =============================================
// 4. Delete a review
// =============================================
const deleteReview = tryCatchAsyncMiddleWare(async (req, res) => {
  const { reviewId } = req.params;

  const review = await ReviewModel.findByIdAndDelete(reviewId);

  if (!review)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Review not found" });

  res.status(STATUS_CODES.HTTP_200_OK).json({
    message: "Review deleted successfully",
  });
});

export { createReview, updateReview, deleteReview, getReviewsByTherapist };
