import express from "express";
import {
  getAllUsers,
  getUserProfile,
  updateUserProfile,
  deleteUserProfile,
} from "../controller/userController.js";
import {
  isLoginUser,
  isUser,
  isVerified,
} from "../middleware/authenticationMiddleWare.js";

const router = express.Router();

// Get all users (paginated, searchable, filterable)
router.get("/", getAllUsers);

// Get single user profile
router.get("/:userId", getUserProfile);

// Update user profile
router.put("/:userId", isUser, isVerified, isLoginUser, updateUserProfile);

// Delete user profile
router.delete("/:userId", isUser, isVerified, isLoginUser, deleteUserProfile);

export default router;
