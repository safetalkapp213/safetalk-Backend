import mongoose from "mongoose";

const BookingSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserModel",
      unique: [true, "User ID is required"],
    },
    therapistId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserModel",
      unique: [true, "Therapist ID is required"],
    },
    status: {
      type: String,
      enum: ["Confirmed", "Payment Pending", "Approval Pending", "Canceled"],
    },
  },

  { timestamps: true }
);

const BookingModel = mongoose.model("BookingModel", BookingSchema);
export default BookingModel;
