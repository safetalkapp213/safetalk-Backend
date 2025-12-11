import mongoose from "mongoose";

const TherapistProfileSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserModel",
      unique: [
        true,
        "A therapist profile already exists for this account. Please update your existing profile instead of creating a new one.",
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
      enum: ["Therapist", ""],
    },
    bio: {
      type: String,
    },
    location: {
      address: {
        type: String, // e.g. "Aare Onibon Bus Stop, Old Ibadan Oyo Road"
      },
      state: {
        type: String, // e.g. "Oyo State"
      },
      country: {
        type: String, // e.g. "Nigeria"
      },
    },

    profilePictureUrl: {
      type: String,
    },
    coverPictureUrl: {
      type: String,
    },
    sessionFormat: {
      type: String,
      default: "",
      enum: ["Virtual", "Onsite", "Hybrid", ""],
      // required: [true, "Session format is required"],
    },
    laguages: {
      type: [String],
      default: "English",
    },
    availability: [
      {
        day: {
          type: String,
          // required: true,
          enum: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
        },
        timeRange: {
          type: String,
          // required: true,
        },
      },
    ],

    approved: {
      type: Boolean,
      default: false,
    },
    yearsOfExperience: {
      type: String,
      // required: [true, "Years of experience is required"],
    },
    rating: {
      type: String,
    },
    clinicalClassifications: {
      type: [String],
      // required: [true, "At least one clinical classification is required"],
    },

    sessionDurationInMinutes: {
      type: String,
    },

    feePerSession: {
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

const TherapistProfileModel = mongoose.model(
  "TherapistProfileModel",
  TherapistProfileSchema
);
export default TherapistProfileModel;
