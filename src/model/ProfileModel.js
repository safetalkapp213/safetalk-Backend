import mongoose from "mongoose";

const ProfileSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserModel",
      unique: [
        true,
        "A profile already exists for this account. Please update your existing profile instead of creating a new one.",
      ],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    fullName: {
      type: String,
      required: [true, "Fullname is required"],
    },

    role: {
      type: String,
      default: "",
      enum: ["Patient", ""],
    },
    bio: {
      type: String,
    },
    address: {
      type: String,
    },

    dateOfBirth: {
      type: Date,
    },
    age: {
      type: Number,
    },
    location: {
      type: String,
    },

    profilePictureUrl: {
      type: String,
    },
    coverPictureUrl: {
      type: String,
    },
    receiveEmailNotification: {
      type: Boolean,
      default: false,
    },
    receivePushNotification: {
      type: Boolean,
      default: false,
    },

    onboarded: {
      type: Boolean,
      default: false,
    },
    subscriptionType: {
      type: String,
      enum: ["none", "basic", "premium"],
      default: "none",
    },
    subScriptionCode: {
      type: String,
    },
  },

  { timestamps: true }
);

const ProfileModel = mongoose.model("ProfileModel", ProfileSchema);
export default ProfileModel;
