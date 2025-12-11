import express from "express";
import {
  getAllTherapists,
  getTherapistProfile,
  createTherapistProfile,
  updateTherapistProfile,
  deleteTherapistProfile,
  approveTherapist,
} from "../controller/therapyController.js";
import {
  isAdmin,
  isLoginUser,
  isUser,
  isVerified,
} from "../middleware/authenticationMiddleWare.js";

const router = express.Router();

// GET all therapists (paginated, searchable, filterable)
router.get("/", getAllTherapists);

// GET a therapist profile
router.get("/:userId", getTherapistProfile);

// CREATE therapist profile
router.post("/", isLoginUser, isUser, isVerified, createTherapistProfile);

// UPDATE therapist profile
router.put(
  "/:therapistId",
  isLoginUser,
  isUser,
  isVerified,
  updateTherapistProfile
);

// DELETE therapist profile
router.delete(
  "/:userId",
  isLoginUser,
  isUser,
  isVerified,

  deleteTherapistProfile
);

// ADMIN APPROVE THERAPIST
router.patch(
  "/approve/:userId",
  isLoginUser,
  isUser,
  isVerified,

  isAdmin,
  approveTherapist
);

export default router;
