import ProfileModel from "../model/ProfileModel.js";
import { CustomError } from "./CustomError.js";
import tryCatchAsyncMiddleWare from "./tryCatchAsyncMiddleWare.js";

const isSubscribed = tryCatchAsyncMiddleWare(async (req, res, next) => {
  const userId = req.user._id;
  console.log("is subscribed user id ===> ", userId);
  if (!userId) {
    return next(
      new CustomError(
        "Access Denied: No account found with the provided details. Please sign up to create a new account.",
        401
      )
    );
  }

  const profile = await ProfileModel.findOne({ userId: userId });

  if (profile && profile.subscriptionType !== "none") {
    next(); // User is subscribed, proceed
  } else {
    return next(new CustomError("User is not subscribed", 403));
  }
});

export { isSubscribed };
