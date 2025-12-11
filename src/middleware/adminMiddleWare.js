import ProfileModel from "../model/ProfileModel.js";
import { CustomError } from "./CustomError.js";
import tryCatchAsyncMiddleWare from "./tryCatchAsyncMiddleWare.js";

const isAdmin = tryCatchAsyncMiddleWare(async (req, res, next) => {
  const userId = req.userId; // Assuming you have userId in req from the protect middleware
  if (!userId) {
    return next(new CustomError("User ID not found", 401));
  }

  const profile = await ProfileModel.findOne({ userId });

  if (profile && profile.role === "Admin") {
    next(); // User is an admin, proceed
  } else {
    return next(new CustomError("Not authorized as an admin", 403));
  }
});

export { isAdmin };
