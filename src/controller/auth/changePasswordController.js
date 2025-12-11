import bcrypt from "bcrypt";
import { CustomError } from "../../middleware/CustomError.js";
import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare.js";
import UserModel from "../../model/UserModel.js";
import sendEmailTemplate from "../../utils/sendEmailNotification.js";
import { STATUS_CODES } from "../../utils/statusCodes.js";

const changePasswordController = tryCatchAsyncMiddleWare(
  async (req, res, next) => {
    const { userId, oldPassword, newPassword } = req.body;
    const user = await UserModel.findOne({ _id: userId });

    if (!user) {
      const error = new CustomError(
        "Sorry, we couldn't find an account with that information. Please sign up to get started.",
        STATUS_CODES.HTTP_404_NOT_FOUND
      );
      return next(error);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    console.log(`${newPassword}:${hashedPassword}`.yellow);
    console.log(`${oldPassword}:${user.password}`.yellow);

    if (await bcrypt.compare(oldPassword, user.password)) {
      user.password = hashedPassword;

      await user.save();
      //  <li>Click on the link below to cancel the password change:</li>
      //  <a href="" style="color: #0056b3;">Cancel Password Change</a>

      const subjectTitle =
        "Important: Password Change Notification - LearnChain";
      const emailBody = `<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <h2 style="color: #0056b3;">Hello ${user.username},</h2>
      
      <p>We wanted to inform you that your LearnChain account password was recently changed. If this was you, no further action is needed, and you can continue using your account as usual.</p>
      
      <p><b>If you did not request this change</b>, please secure your account immediately by following these steps:</p>
      <ol>
        <li>Reset your password using the "Forgot Password" feature on our login page:</li>
        <a href="[ResetPasswordLink]" style="color: #0056b3;">Reset Password</a>
        <li>Contact our support team for further assistance if needed:</li>
        <a href="mailto:support@LearnChain.com" style="color: #0056b3;">support@LearnChain.com</a>
      </ol>
    
      <p>For your security, always ensure your account information is kept confidential. Avoid sharing your credentials with anyone.</p>
      
      <p>If this action was authorized by you, please disregard this email.</p>
    
      <p style="color: #888;">If you have any questions, feel free to reach out to our support team.</p>
    
      <p>Thank you for choosing LearnChain!</p>
      
      <p style="font-size: 0.9em; color: #888;">This is an automated email. Please do not reply.</p>
    </div>
    `;
      sendEmailTemplate(user?.email, subjectTitle, emailBody);

      res.status(STATUS_CODES.HTTP_200_OK).json({
        status: "success",
        message: "You have successfully updated your password!",
      });
    } else {
      const error = new CustomError(
        "The password you entered is incorrect.",
        STATUS_CODES.HTTP_404_NOT_FOUND
      );
      return next(error);
    }
  }
);

export default changePasswordController;
