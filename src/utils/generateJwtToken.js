import jwt from "jsonwebtoken";

const generateJwtToken = (res, id) => {
  const token = jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  console.log(" generateJwtToken ===> ", token);
  // set jwt as http-only cookie
  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "dev" ? true : false,
    sameSite: process.env.NODE_ENV !== "dev" ? "none" : "strict",
    // maxAge: 1 * 60 * 1000, // 5 mins
    maxAge: 30 * 24 * 60 * 60 * 1000, //30d
  });
};

export default generateJwtToken;
