import mongoose from "mongoose";

const { Schema } = mongoose;

const OtpSchema = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserModel",
    },
    otp: {
      type: String,
      required: [true, "OTP code is required "],
    },
    createdAt: { type: Date, default: Date.now, expires: "1m" },
  },
  { timestamps: true }
);

const OtpModel = mongoose.model("OtpModel", OtpSchema);
export default OtpModel;
