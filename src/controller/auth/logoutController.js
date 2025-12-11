import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare.js";
import { STATUS_CODES } from "../../utils/statusCodes.js";

const logoutUser = tryCatchAsyncMiddleWare(async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "prod",
    expires: new Date(0),
  });

  res
    .status(STATUS_CODES.HTTP_200_OK)
    .json({ message: "Logged out successful!" });
});

export default logoutUser;

// import tryCatchAsyncMiddleWare from "../../middleware/tryCatchAsyncMiddleWare";
// import { STATUS_CODES } from "../../utils/statusCodes";

// const logoutUser = tryCatchAsyncMiddleWare(async (req, res) => {
//   res.cookie("jwt", "", {
//     httpOnly: true,  // Prevents client-side access
//     secure: process.env.NODE_ENV === "production", // Only send in HTTPS (production)
//     sameSite: "strict", // Protects against CSRF attacks
//     expires: new Date(0), // Immediately expires the cookie
//   });

//   return res
//     .status(STATUS_CODES.HTTP_200_OK)
//     .json({ message: "Logged out successfully!" });
// });

// export default logoutUser;
