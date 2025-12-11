import ProfileModel from "../model/ProfileModel.js";
import { CustomError } from "./CustomError.js";
import tryCatchAsyncMiddleWare from "./tryCatchAsyncMiddleWare.js";

const withdrawToken = tryCatchAsyncMiddleWare(async (req, res, next) => {
  const userId = req.userId;
  const withdrawalAmount = req.body.amount; // Assuming the withdrawal amount is in the request body

  if (!userId) {
    return next(new CustomError("User ID not found", 401));
  }

  if (
    !withdrawalAmount ||
    typeof withdrawalAmount !== "number" ||
    withdrawalAmount <= 0
  ) {
    return next(new CustomError("Invalid withdrawal amount", 400));
  }

  const profile = await ProfileModel.findOne({ userId });

  if (profile && profile.walletBalance >= withdrawalAmount) {
    // Proceed with withdrawal
    profile.walletBalance -= withdrawalAmount;
    await profile.save();

    // You might want to log the transaction or perform other operations here.

    req.updatedWalletBalance = profile.walletBalance; // Add updated balance to request

    next(); // Proceed
  } else {
    return next(new CustomError("Insufficient wallet balance", 400));
  }
});

export { withdrawToken };
