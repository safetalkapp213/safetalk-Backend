import mongoose from "mongoose";

const UserSchema = mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "user email is required"],
      unique: true,
    },

    username: {
      type: String,
      required: true,
      unique: [true],
    },
    password: {
      type: String,
      required: [true, "user password is required"],
    },
    verified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const UserModel = mongoose.model("UserModel", UserSchema);
export default UserModel;
