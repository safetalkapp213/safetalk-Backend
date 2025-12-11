import bcrypt from "bcrypt";
import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare.js";
import UserModel from "../../model/UserModel.js";
import { STATUS_CODES } from "../../utils/statusCodes.js";
import { CustomError } from "../../middleware/CustomError.js";
import OtpModel from "../../model/OtpModel.js";

const resetPasswordController = tryCatchAsyncMiddleWare(
  async (req, res, next) => {
    const { email, resetCode, newPassword } = req.body;

    const user = await UserModel.findOne({
      email,
    });

    if (!user) {
      return next(
        new CustomError("User not found", STATUS_CODES.HTTP_400_BAD_REQUEST)
      );
    }

    const userOtp = await OtpModel.findOne({ userId: user._id });

    if (!userOtp) {
      return next(
        new CustomError(
          "Invalid or expired reset code.",
          STATUS_CODES.HTTP_400_BAD_REQUEST
        )
      );
    }

    if (userOtp) {
      const otpTime = new Date(userOtp.createdAt).getTime(); // Full timestamp in ms
      const currentTime = new Date().getTime(); // Current time in ms
      const expiryTime = 600000; // 10 minutes in ms

      if (currentTime - otpTime >= expiryTime) {
        // delete user in otp model after otp time out
        await OtpModel.deleteOne({ userId: user._id });
        const error = new CustomError(
          "Reset code timeout!",
          STATUS_CODES.HTTP_400_BAD_REQUEST
        );
        return next(error);
      }
      if (userOtp.otp === resetCode) {
        console.log("verify user 2 ===> ", user);
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        // delete user in otp model after verification
        await OtpModel.deleteOne({ userId: user._id });
        console.log("verify user 3 ===> ", user);
        res.status(STATUS_CODES.HTTP_200_OK).json({
          status: "success",
          message: "Password has been reset successfully.",
        });
      }
      if (userOtp.otp !== resetCode) {
        const error = new CustomError(
          "Reset code incorrect!",
          STATUS_CODES.HTTP_400_BAD_REQUEST
        );
        return next(error);
      }
      // else {
      //   const error = new CustomError(
      //     "Oops! An error occured while resetting your password. Please try again later",
      //     STATUS_CODES.HTTP_400_BAD_REQUEST
      //   );
      //   return next(error);
      // }
    }
  }
);

export default resetPasswordController;
