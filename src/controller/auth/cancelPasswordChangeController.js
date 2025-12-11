import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare.js";
import UserModel from "../../model/UserModel.js";

/**
 * there is need to ensure users do not click the link again to change username, after the first notification
 * this time new password
 */
const cancelPasswordChangeController = tryCatchAsyncMiddleWare(
  async (req, res, next) => {
    const { userId } = req.body;
    const { newPassword } = req.params; //recently changed password passed as a parameter through the link

    const user = await UserModel.findById({ _id: userId });
    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(newPassword, salt);
    console.log(`${newPassword}:${hashedPassword}`.yellow);
    console.log(`${oldPassword}:${user.password}`.yellow);

    if (await bcrypt.compare(newPassword, user.password)) {
      user.password = user.oldPassword;
      await user.save();

      res.status(STATUS_CODES.HTTP_200_OK).json({
        status: "success",
        message: "Password reset canceled successful!",
      });
    } else {
      const error = new CustomError(
        "The link is no longer active. Password reset already canceled",
        STATUS_CODES.HTTP_404_NOT_FOUND
      );
      return next(error);
    }
  }
);
