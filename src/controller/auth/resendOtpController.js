import { CustomError } from "../../middleware/CustomError.js";
import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare.js";
import OtpModel from "../../model/OtpModel.js";
import UserModel from "../../model/UserModel.js";
import generateOneTimePassword from "../../utils/generateOneTimePassword.js";
import sendEmailTemplate from "../../utils/sendEmailNotification.js";
import { STATUS_CODES } from "../../utils/statusCodes.js";

export const resendOtpCode = tryCatchAsyncMiddleWare(async (req, res, next) => {
  const { email } = req.body;
  const user = await UserModel.findOne({ email: email.toLowerCase() });

  // if user does not exist
  if (!user) {
    const error = new CustomError(
      "We couldn't find an account associated with that information. Please create a new account to get started.",
      STATUS_CODES.HTTP_404_NOT_FOUND
    );
    return next(error);
  }
  // check if user is verified
  if (user.verified) {
    const error = new CustomError(
      "Your account has already been verified. Please log in to continue.",
      STATUS_CODES.HTTP_400_BAD_REQUEST
    );
    return next(error);
  }

  //  generate  and send otp
  const otp = generateOneTimePassword(6);
  // Email subject and body
  const subjectTitle =
    "LearnChain Account Activation: Verify Your Email Address";
  const emailBody = `
    <!DOCTYPE html>
    <html>
    <head>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #F2F2F2;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 600px;
        margin: 30px auto;
        background: #ffffff;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        text-align: center;
      }
      .logo {
        width: 100px;
        margin-bottom: 20px;
      }
      .header {
        font-size: 24px;
        font-weight: bold;
        color: #008080;
        margin-bottom: 10px;
      }
      .otp-box {
        background: #008080;
        color: #ffffff;
        font-size: 24px;
        font-weight: bold;
        padding: 15px;
        text-align: center;
        letter-spacing: 5px;
        border-radius: 4px;
        margin: 20px 0;
      }
      .content {
        color: #555;
        font-size: 16px;
        line-height: 1.6;
      }
      .footer {
        font-size: 14px;
        color: #777;
        margin-top: 20px;
      }
      .footer a {
        color: #008080;
        text-decoration: none;
      }
    </style>
  </head>
      <body>
        <div class="container">
            <img
            class="logo"
            src="https://jamb-backend.onrender.com/public/logo.png"
            alt="LearnCHain Logo"
          />
          <div class="header">Welcome to LearnChain!</div>
          <div class="content">
            <p>Thank you for joining LearnChain! To complete your registration, please use the one-time password (OTP) below. This OTP is valid for <strong>10 minutes</strong>.</p>
            <div class="otp-box">${otp}</div>
            <p>If you didn’t sign up for LearnChain, please ignore this email or contact our support team.</p>
          </div>
          <div class="footer">
          <p>© 2024 LearnChain. All rights reserved.</p>
          <p>If you need assistance, please <a href="https://www.learnchain.com/support" style="color: #4caf50; text-decoration: none;">contact support</a>.</p>
        </div>
        </div>
    
      `;
  sendEmailTemplate(email, subjectTitle, emailBody);
  const userotp = await OtpModel.create({
    userId: user._id,
    otp: otp.toString(),
  });

  if (userotp) {
    res.status(STATUS_CODES.HTTP_200_OK).json({
      status: "success",
      message:
        "A one-time password (OTP) has been sent to your email address. Please check your inbox and enter the code on your device to complete your registration and access your account.",
    });
  } else {
    const error = new CustomError(
      "Unable to send otp. Please try again later",
      STATUS_CODES.HTTP_400_BAD_REQUEST
    );
    return next(error);
  }
});
