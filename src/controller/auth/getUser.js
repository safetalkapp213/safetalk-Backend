import { CustomError } from "../../middleware/CustomError.js";
import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare.js";
import UserModel from "../../model/UserModel.js";
import { STATUS_CODES } from "../../utils/statusCodes.js";

export const getUser = tryCatchAsyncMiddleWare(async (req, res, next) => {
  const user = await UserModel.findById({ _id: req.params.id }).select(
    "-password"
  );

  if (!user) {
    const error = new CustomError(
      "User not found",
      STATUS_CODES.HTTP_404_NOT_FOUND
    );
    return next(error);
  }
  if (user) {
    res
      .status(STATUS_CODES.HTTP_200_OK)
      .json({ status: "success", message: "Get user successful", data: user });
  }
});
