import express from "express";
import multer from "multer";
import { updateProfilePicture } from "../controller/uploadProfilePicture.js";
import {
  isLoginUser,
  isUser,
  isVerified,
} from "../middleware/authenticationMiddleWare.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() }); // memory storage for buffer

// Update profile picture
router.put(
  "/profile-picture/:userId",
  isUser,
  isVerified,
  isLoginUser,
  upload.single("file"),
  updateProfilePicture
);

export default router;
