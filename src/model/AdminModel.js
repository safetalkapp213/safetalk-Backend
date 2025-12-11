// ================= Admin Model =================
import mongoose from "mongoose";

const AdminSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserModel",
      unique: [true, "Admin account already exists"],
      required: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    fullName: {
      type: String,
      required: [true, "Full name is required"],
    },
    role: {
      type: String,
      enum: ["Admin"],
      default: "Admin",
    },
    profilePictureUrl: {
      type: String,
    },
  },
  { timestamps: true }
);

const AdminModel = mongoose.model("AdminModel", AdminSchema);
export default AdminModel;
