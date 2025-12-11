import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare.js";
import UserModel from "../../model/UserModel.js";
import sendEmailTemplate from "../../utils/sendEmailNotification.js";
import { STATUS_CODES } from "../../utils/statusCodes.js";
import { CustomError } from "../../middleware/CustomError.js";
import OtpModel from "../../model/OtpModel.js";

// Generate a 6-digit code
const generateResetCode = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

const forgotPasswordController = tryCatchAsyncMiddleWare(
  async (req, res, next) => {
    const { email } = req.body;
    const user = await UserModel.findOne({ email });

    if (!user) {
      return next(
        new CustomError(
          "User with this email does not exist.",
          STATUS_CODES.HTTP_404_NOT_FOUND
        )
      );
    }

    const resetCode = generateResetCode();
    const codeExpiry = Date.now() + 10 * 60 * 1000; // 10 minutes expiry

    const userotp = await OtpModel.create({
      userId: user._id,
      otp: resetCode.toString(),
    });
    // user.resetCode = resetCode;
    // user.resetCodeExpire = codeExpiry;
    // await user.save();
    if (!userotp) {
      return next(
        new CustomError(
          "Unable to generate reset code. Please try again later",
          STATUS_CODES.HTTP_400_BAD_REQUEST
        )
      );
    }

    const subjectTitle = "Your Password Reset Code - LearnChain";
    const emailBody = `
    <div style="font-family: Arial, sans-serif; color: #333;">
      <h2>Hello,</h2>
      <p>Your password reset code is:</p>
      <h1 style="color: #0056b3;">${resetCode}</h1>
      <p>This code will expire in 10 minutes.</p>
      <p>If you did not request this, please ignore this email.</p>
    </div>
  `;

    sendEmailTemplate(user.email, subjectTitle, emailBody);

    res.status(STATUS_CODES.HTTP_200_OK).json({
      status: "success",
      message: "Reset code sent to your email.",
    });
  }
);

export default forgotPasswordController;
