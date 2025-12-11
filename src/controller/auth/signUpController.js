import { CustomError } from "../../middleware/CustomError.js";
import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare.js";
import bcrypt from "bcrypt";
import OtpModel from "../../model/OtpModel.js";
import UserModel from "../../model/UserModel.js";
import generateOneTimePassword from "../../utils/generateOneTimePassword.js";
import sendEmailTemplate from "../../utils/sendEmailNotification.js";
import { STATUS_CODES } from "../../utils/statusCodes.js";
import validateUserEmail from "../../utils/validateUserEmail.js";
import ProfileModel from "../../model/ProfileModel.js";
import TherapistProfileModel from "../../model/TherapistProfile.js";
import AdminModel from "../../model/AdminModel.js";

const signUpController = tryCatchAsyncMiddleWare(async (req, res, next) => {
  const { fullName, email, password, role } = req.body;

  //   check if email is valid
  if (!validateUserEmail(email)) {
    const error = new CustomError(
      "Invalid email address. Kindly verify and re-enter.",
      STATUS_CODES.HTTP_400_BAD_REQUEST
    );
    return next(error);
  }
  if (!role) {
    const error = new CustomError(
      "User role is required.",
      STATUS_CODES.HTTP_400_BAD_REQUEST
    );
    return next(error);
  }

  const newEmail = email.toLowerCase();
  const user = await UserModel.findOne({ email: newEmail });

  if (user && user.email && user.verified) {
    const error = new CustomError(
      "An account with this email already exists. Please log in to continue.",
      STATUS_CODES.HTTP_404_NOT_FOUND
    );
    return next(error);
  }

  //  email exists but not verified

  if (user && user.email && !user.verified) {
    const error = new CustomError(
      "An account associated with this email already exists, but it has not yet been verified. Please verify your account to complete the registration process",
      STATUS_CODES.HTTP_404_NOT_FOUND
    );
    return next(error);
  }

  //  email exists and verified
  if (user && user.email && user.verified) {
    const error = new CustomError(
      "An account with this email already exists.",
      STATUS_CODES.HTTP_404_NOT_FOUND
    );
    return next(error);
  }

  //   hash password
  const salt = await bcrypt.genSalt(10);
  console.log(`salt ===> ${salt}`);
  const hashedPassword = await bcrypt.hash(password, salt);
  console.log(`${password}:${hashedPassword}`.yellow);
  const otp = generateOneTimePassword(6); //generate otp

  //   create user
  const createUser = await UserModel.create({
    email: newEmail,
    password: hashedPassword,
    username: newEmail.split("@")[0],
  });

  if (createUser) {
    const userotp = await OtpModel.create({
      userId: createUser?._id,
      otp: otp.toString(),
    });

    // Email subject and body
    const subjectTitle = "SafeTalk Account Verification – Confirm Your Email";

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
        color: #0a6e6e;
        margin-bottom: 10px;
      }
      .otp-box {
        background: #0a6e6e;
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
        color: #0a6e6e;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <img
        class="logo"
        src="https://jamb-backend.onrender.com/public/logo.png"
        alt="SafeTalk Logo"
      />
      <div class="header">Verify Your Email</div>
      <div class="content">
        <p>
          Welcome to <strong>SafeTalk</strong> — your secure space to connect
          with verified therapists and book private therapy sessions with ease.
        </p>
        <p>
          To activate your account, please enter the verification code below.
          This code is valid for <strong>10 minutes</strong>.
        </p>
      </div>

      <div class="otp-box">${otp}</div>

      <div class="content">
        <p>
          If you did not create an account on SafeTalk, kindly ignore this email
          or contact our support team immediately.
        </p>
      </div>

      <div class="footer">
        <p>© 2024 SafeTalk. All rights reserved.</p>
        <p>
          Need help? <a href="https://www.safetalk.com/support">Contact Support</a>.
        </p>
      </div>
    </div>
  </body>
</html>
`;

    // Send the email if user otp has been generated
    if (userotp) {
      await sendEmailTemplate(email, subjectTitle, emailBody);

      if (role === "Patient") {
        const createprofile = await ProfileModel.create({
          userId: createUser._id,
          email: newEmail,
          fullName: fullName,
          role: role,
        });

        if (createprofile) {
          // Return response
          res.status(201).json({
            status: "success",
            message:
              "Thank you for signing up! We’ve sent an OTP to your email address. Please check your inbox and enter the code on your device to complete your registration and access your account.",
          });
        }
      } else if (role === "Therapist") {
        const createprofile = await TherapistProfileModel.create({
          userId: createUser._id,
          email: newEmail,
          fullName: fullName,
          role: role,
        });

        if (createprofile) {
          // Return response
          res.status(201).json({
            status: "success",
            message:
              "Thank you for signing up! We’ve sent an OTP to your email address. Please check your inbox and enter the code on your device to complete your registration and access your account.",
          });
        }
      } else if (role === "Admin") {
        const createprofile = await AdminModel.create({
          userId: createUser._id,
          email: newEmail,
          fullName: fullName,
          role: role,
        });

        if (createprofile) {
          // Return response
          res.status(201).json({
            status: "success",
            message:
              "Thank you for signing up! We’ve sent an OTP to your email address. Please check your inbox and enter the code on your device to complete your registration and access your account.",
          });
        }
      } else {
        const error = new CustomError(
          "Oops! An error occured while creating profile. Please try again later.",
          STATUS_CODES.HTTP_400_BAD_REQUEST
        );
        return next(error);
      }
    } else {
      const error = new CustomError(
        "Oops! An error occured while generating the OTP. Please try again later.",
        STATUS_CODES.HTTP_400_BAD_REQUEST
      );
      return next(error);
    }
  }
});
export default signUpController;
