import express from "express";
import loginUser from "../controller/auth/loginController.js";
import verifyUserController from "../controller/auth/verifyUserController.js";
import signUpController from "../controller/auth/signUpController.js";
import { isLoginUser } from "../middleware/authenticationMiddleWare.js";
import { getUser } from "../controller/auth/getUser.js";
import { resendOtpCode } from "../controller/auth/resendOtpController.js";
import changePasswordController from "../controller/auth/changePasswordController.js";
import resetPasswordController from "../controller/auth/resetPasswordController.js";
import forgotPasswordController from "../controller/auth/forgotPasswordController.js";
import logoutUser from "../controller/auth/logoutController.js";

const router = express.Router();

router.post("/signin", loginUser);
router.post("/verify-email", verifyUserController);
router.post("/signup", signUpController);
router.post("/resend-otp", resendOtpCode);
router.put("/change-password", isLoginUser, changePasswordController);
router.post("/forgot-password", forgotPasswordController);
router.post("/reset-password", resetPasswordController);
router.post("/signout", logoutUser);
export default router;
