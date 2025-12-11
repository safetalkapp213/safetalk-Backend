import { CustomError } from "../../middleware/CustomError.js";
import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare.js";
import bcrypt from "bcrypt";
import { STATUS_CODES } from "../../utils/statusCodes.js";
import generateJwtToken from "../../utils/generateJwtToken.js";
import UserModel from "../../model/UserModel.js";

const loginUser = tryCatchAsyncMiddleWare(async (req, res, next) => {
  const { email, password } = req.body;

  // usename can be either email or email
  const newemail = email.toLowerCase();

  console.log("new email ==>", newemail);

  const user = await UserModel.findOne({ email: newemail });

  console.log("user login ===> ", user);
  if (user && !user.verified) {
    const error = new CustomError(
      "Your email address has not been verified yet. Please check your inbox for the verification email and verify your account to proceed.",
      401
    );
    return next(error);
  } else if (
    user &&
    user.verified &&
    (await bcrypt.compare(password, user.password))
  ) {
    // generate token
    generateJwtToken(res, user._id);

    res.status(STATUS_CODES.HTTP_200_OK).json({
      status: "success",
      message: "Login successful!",
      data: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } else {
    const error = new CustomError(
      "The email or password you entered is incorrect. Please try again.",
      STATUS_CODES.HTTP_400_BAD_REQUEST
    );
    return next(error);
  }
});

export default loginUser;
