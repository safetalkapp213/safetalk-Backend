import mongoose from "mongoose";

const { Schema } = mongoose;

const ReviewSchema = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserModel",
    },
    therapistId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserModel",
    },
    rating: {
      type: String,
      required: [true, "Rating is required "],
    },
    comment: {
      type: String,
      required: [true, "Comment is required"],
    },
  },
  { timestamps: true }
);

const ReviewModel = mongoose.model("ReviewModel", ReviewSchema);
export default ReviewModel;
