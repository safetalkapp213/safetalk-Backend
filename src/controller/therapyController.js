// controllers/therapyController.js
import tryCatchAsyncMiddleWare from "../middleware/tryCatchAsyncMiddleWare.js";
import { STATUS_CODES } from "../utils/statusCodes.js";
import TherapistProfileModel from "../model/TherapistProfile.js";

// =============================================
// 1. Fetch All Therapists (Paginated + Filters + Search)
// =============================================
const getAllTherapists = tryCatchAsyncMiddleWare(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    state,
    country,
    sessionFormat,
    clinicalClass,
  } = req.query;

  const queryObject = {};

  // Search by name or bio
  if (search) {
    queryObject.$or = [
      { fullName: { $regex: search, $options: "i" } },
      { bio: { $regex: search, $options: "i" } },
    ];
  }

  // Filter by location
  if (state) queryObject["location.state"] = state;
  if (country) queryObject["location.country"] = country;

  // Filter by session format
  if (sessionFormat) queryObject.sessionFormat = sessionFormat;

  // Filter by clinical classification
  if (clinicalClass)
    queryObject.clinicalClassifications = { $in: [clinicalClass] };

  const skip = (page - 1) * limit;

  const therapists = await TherapistProfileModel.find(queryObject)
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  const total = await TherapistProfileModel.countDocuments(queryObject);

  res.status(STATUS_CODES.HTTP_200_OK).json({
    page: Number(page),
    limit: Number(limit),
    total,
    totalPages: Math.ceil(total / limit),
    therapists,
  });
});

// =============================================
// 2. Fetch Single Therapist Profile
// =============================================
const getTherapistProfile = tryCatchAsyncMiddleWare(async (req, res) => {
  const { userId } = req.params;

  const therapist = await TherapistProfileModel.findOne({ userId });

  if (!therapist)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Therapist profile not found" });

  res.status(STATUS_CODES.HTTP_200_OK).json({ therapist });
});

// =============================================
// 3. Create Therapist Profile
// =============================================
const createTherapistProfile = tryCatchAsyncMiddleWare(async (req, res) => {
  const data = req.body;

  const exists = await TherapistProfileModel.findOne({ userId: data.userId });
  if (exists) {
    return res.status(STATUS_CODES.HTTP_400_BAD_REQUEST).json({
      message:
        "A therapist profile already exists for this account. Please update the existing profile.",
    });
  }

  const therapist = await TherapistProfileModel.create(data);

  res.status(STATUS_CODES.HTTP_201_CREATED).json({
    message: "Therapist profile created successfully",
    therapist,
  });
});

// =============================================
// 4. Update Therapist Profile
// =============================================
const updateTherapistProfile = tryCatchAsyncMiddleWare(async (req, res) => {
  const { therapistId } = req.params;
  const updates = req.body;

  const therapist = await TherapistProfileModel.findByIdAndUpdate(
    therapistId,
    updates,
    { new: true }
  );

  if (!therapist)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Therapist profile not found" });

  res.status(STATUS_CODES.HTTP_200_OK).json({
    message: "Therapist profile updated successfully",
    therapist,
  });
});

// =============================================
// 5. Delete Therapist Profile
// =============================================
const deleteTherapistProfile = tryCatchAsyncMiddleWare(async (req, res) => {
  const { therapistId } = req.params;

  const therapist = await TherapistProfileModel.findByIdAndDelete(therapistId);

  if (!therapist)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Therapist profile not found" });

  res.status(STATUS_CODES.HTTP_200_OK).json({
    message: "Therapist profile deleted successfully",
  });
});

// =============================================
// 6. Admin Approves Therapist
// =============================================
const approveTherapist = tryCatchAsyncMiddleWare(async (req, res) => {
  const { therapistId } = req.params;

  const therapist = await TherapistProfileModel.findByIdAndUpdate(
    therapistId,
    { approved: true },
    { new: true }
  );

  if (!therapist)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Therapist not found" });

  res.status(STATUS_CODES.HTTP_200_OK).json({
    message: "Therapist approved successfully",
    therapist,
  });
});

export {
  getAllTherapists,
  getTherapistProfile,
  createTherapistProfile,
  updateTherapistProfile,
  deleteTherapistProfile,
  approveTherapist,
};
