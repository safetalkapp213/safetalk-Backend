// ================= Admin Routes =================
import express from "express";
const router = express.Router();
import {
  getAllAdmins,
  getAdminProfile,
  updateAdminProfile,
  deleteAdmin,
} from "../controller/adminController.js";
import {
  isLoginUser,
  isUser,
  isVerified,
} from "../middleware/authenticationMiddleWare.js";

// Routes
// router.get("/", authMiddleware, getAllAdmins);
router.get("/:id", isUser, isVerified, isLoginUser, getAdminProfile);
router.put("/:id", isUser, isVerified, isLoginUser, updateAdminProfile);
router.delete("/:id", isUser, isVerified, isLoginUser, deleteAdmin);

export default router;
