import tryCatchAsyncMiddleWare from "../middleware/tryCatchAsyncMiddleWare.js";
import ProfileModel from "../model/ProfileModel.js";
import { STATUS_CODES } from "../utils/statusCodes.js";

// =============================================
// 1. Get all users (paginated, searchable, filterable)
// =============================================
const getAllUsers = tryCatchAsyncMiddleWare(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    role,
    subscriptionType,
  } = req.query;

  const queryObject = {};

  // Search by name or email
  if (search) {
    queryObject.$or = [
      { fullName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  // Filter by role
  if (role) queryObject.role = role;

  // Filter by subscriptionType
  if (subscriptionType) queryObject.subscriptionType = subscriptionType;

  const skip = (page - 1) * limit;

  const users = await ProfileModel.find(queryObject)
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  const total = await ProfileModel.countDocuments(queryObject);

  res.status(STATUS_CODES.HTTP_200_OK).json({
    page: Number(page),
    limit: Number(limit),
    total,
    totalPages: Math.ceil(total / limit),
    users,
  });
});

// =============================================
// 2. Get a user profile
// =============================================
const getUserProfile = tryCatchAsyncMiddleWare(async (req, res) => {
  const { userId } = req.params;

  console.log("user id at getUserProfile ==>> ", userId);

  const profile = await ProfileModel.findOne({ userId: userId });

  if (!profile)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "User profile not found" });

  res.status(STATUS_CODES.HTTP_200_OK).json({ profile });
});

// =============================================
// 3. Update a user profile
// =============================================
const updateUserProfile = tryCatchAsyncMiddleWare(async (req, res) => {
  const { userId } = req.params;

  const updatedProfile = await ProfileModel.findByIdAndUpdate(
    userId,
    req.body,
    {
      new: true,
    }
  );

  if (!updatedProfile)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "User profile not found" });

  res.status(STATUS_CODES.HTTP_200_OK).json({
    message: "Profile updated successfully",
    profile: updatedProfile,
  });
});

// =============================================
// 4. Delete a user profile
// =============================================
const deleteUserProfile = tryCatchAsyncMiddleWare(async (req, res) => {
  const { userId } = req.params;

  const deletedProfile = await ProfileModel.findByIdAndDelete(userId);

  if (!deletedProfile)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "User profile not found" });

  res.status(STATUS_CODES.HTTP_200_OK).json({
    message: "User profile deleted successfully",
  });
});

export { getAllUsers, deleteUserProfile, updateUserProfile, getUserProfile };
