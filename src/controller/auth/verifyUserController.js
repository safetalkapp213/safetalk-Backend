import { CustomError } from "../../middleware/CustomError.js";
import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare.js";
import OtpModel from "../../model/OtpModel.js";
import UserModel from "../../model/UserModel.js";
import generateJwtToken from "../../utils/generateJwtToken.js";
import { STATUS_CODES } from "../../utils/statusCodes.js";

const verifyUserController = tryCatchAsyncMiddleWare(async (req, res, next) => {
  const { email, otp } = req.body;

  let user = await UserModel.findOne({
    email: email.toLowerCase(),
  });

  if (!user) {
    const error = new CustomError(
      "Sorry, we couldn't find an account with that information. Please sign up to get started.",
      STATUS_CODES.HTTP_404_NOT_FOUND
    );
    return next(error);
  }
  if (user && user.verified) {
    const error = new CustomError(
      "Your account has already been verified. Please log in to continue.",
      STATUS_CODES.HTTP_400_BAD_REQUEST
    );
    return next(error);
  }

  if (user && !user.verified) {
    const userOtp = await OtpModel.findOne({ userId: user._id });
    if (userOtp) {
      const otpTime = new Date(userOtp.createdAt).getTime(); // Full timestamp in ms
      const currentTime = new Date().getTime(); // Current time in ms
      const expiryTime = 600000; // 10 minutes in ms

      if (currentTime - otpTime >= expiryTime) {
        // delete user in otp model after otp time out
        await OtpModel.deleteOne({ userId: user._id });
        const error = new CustomError(
          "OTP timeout!",
          STATUS_CODES.HTTP_400_BAD_REQUEST
        );
        return next(error);
      } else if (userOtp.otp === otp) {
        console.log("verify user 2 ===> ", user);
        user.verified = true;
        await user.save();
        // delete user in otp model after verification
        await OtpModel.deleteOne({ userId: user._id });
        console.log("verify user 3 ===> ", user);
        generateJwtToken(res, user._id);
        res.status(STATUS_CODES.HTTP_200_OK).json({
          status: "success",
          message: "User verification successful!",
          data: {
            _id: user._id,
            email: user.email,
          },
        });
      } else if (userOtp.otp !== otp) {
        const error = new CustomError(
          "Otp incorrect!",
          STATUS_CODES.HTTP_400_BAD_REQUEST
        );
        return next(error);
      } else {
        const error = new CustomError(
          "Error verifying otp",
          STATUS_CODES.HTTP_400_BAD_REQUEST
        );
        return next(error);
      }
    }
  }
});

export default verifyUserController;
