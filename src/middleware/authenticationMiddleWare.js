import jwt from "jsonwebtoken";
import tryCatchAsyncMiddleWare from "./tryCatchAsyncMiddleWare.js";
import { CustomError } from "./CustomError.js";
import { STATUS_CODES } from "../utils/statusCodes.js";
import UserModel from "../model/UserModel.js";

/**
 * req.user, req.isAdmin, req.verified queries are separated because
 *  we want to send messages to user on case by case situation
 **/

// admin middleware
const isAdmin = tryCatchAsyncMiddleWare(async (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(STATUS_CODES.HTTP_401_UNAUTHORIZED_ACCESS);
    throw new Error("Unauthorized access!");
  }
});

const isVerified = tryCatchAsyncMiddleWare(async (req, res, next) => {
  console.log("req.user from isverified ====>>> ", req.user);
  if (req.user) {
    console.log("req.user from isverified ====>>> ", req.user);
    const user = await UserModel.findById(req.user._id);
    if (user.verified) {
      next();
    } else {
      const error = new CustomError(
        "Access denied! Please verify your account to proceed.",
        STATUS_CODES.HTTP_401_UNAUTHORIZED_ACCESS
      );
      return next(error);
    }
  } else {
    // res.status(STATUS_CODES.HTTP_401_UNAUTHORIZED_ACCESS).json({
    //   success: false,
    //   message: "Access denied! Please verify your account to proceed.",
    // });

    const error = new CustomError(
      "Access denied! Please verify your account to proceed.",
      STATUS_CODES.HTTP_401_UNAUTHORIZED_ACCESS
    );
    return next(error);
  }
});
const isUser = tryCatchAsyncMiddleWare(async (req, res, next) => {
  const user = UserModel.findOne({ _id: req._id });
  if (user) {
    next();
  } else {
    const error = new CustomError(
      "Access Denied: No account found with the provided details. Please sign up to create a new account.",
      STATUS_CODES.HTTP_401_UNAUTHORIZED_ACCESS
    );
    return next(error);
  }
});

const isLoginUser = tryCatchAsyncMiddleWare(async (req, res, next) => {
  let token;
  // read jwt from cookie
  token = req.cookies.jwt;
  console.log("token at isLoginUser ===> ", token);

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log("decoded at isLoginUser ===> ", decoded);
      req.user = await UserModel.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      console.log(error);
      const newerror = new CustomError(
        "Unauthorized Access! Login to your account to cotinue.",
        STATUS_CODES.HTTP_401_UNAUTHORIZED_ACCESS
      );
      return next(error);
    }
  } else {
    const error = new CustomError(
      "Unauthorized Access! Login to your account to cotinue.",
      STATUS_CODES.HTTP_401_UNAUTHORIZED_ACCESS
    );
    return next(error);
  }
});

export { isAdmin, isVerified, isUser, isLoginUser };
