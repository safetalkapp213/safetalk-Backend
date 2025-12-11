import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import path from "path";
import ProfileModel from "../model/ProfileModel.js";
import { STATUS_CODES } from "../utils/statusCodes.js";
import { CustomError } from "../middleware/CustomError.js";

export const updateProfilePicture = async (req, res, next) => {
  const { userId } = req.params;

  try {
    // Find user profile
    const profile = await ProfileModel.findOne({ userId });
    if (!profile) {
      return res
        .status(STATUS_CODES.HTTP_404_NOT_FOUND)
        .json({ message: "Profile not found" });
    }

    const s3 = new S3Client({
      region: process.env.AWS_BUCKET_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY || "",
        secretAccessKey: process.env.AWS_SECRET_KEY || "",
      },
    });

    // Delete old profile picture if exists
    if (profile.profilePictureUrl) {
      const urlParts = profile.profilePictureUrl.split(".amazonaws.com/");
      const key = urlParts[1];
      if (key) {
        try {
          await s3.send(
            new DeleteObjectCommand({
              Bucket: process.env.AWS_BUCKET_NAME,
              Key: key,
            })
          );
        } catch (err) {
          console.error("Error deleting old profile image from S3:", err);
        }
      }
    }

    // Upload new profile picture
    const file = req.file;
    if (!file) {
      return res
        .status(STATUS_CODES.HTTP_400_BAD_REQUEST)
        .json({ message: "No file uploaded" });
    }

    const fileExtension = path.extname(file.originalname);
    const fileName = `profiles/${userId}${fileExtension}`;

    const uploadParams = {
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: fileName,
      Body: file.buffer,
      ContentType: file.mimetype,
    };

    const result = await s3.send(new PutObjectCommand(uploadParams));
    if (!result.ETag) {
      throw new CustomError(
        "Failed to upload to S3",
        STATUS_CODES.HTTP_500_INTERNAL_SERVER_ERROR
      );
    }

    const newProfileUrl = `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_BUCKET_REGION}.amazonaws.com/${fileName}`;

    // Update profile with new URL
    profile.profilePictureUrl = newProfileUrl;
    await profile.save();

    res.status(STATUS_CODES.HTTP_200_OK).json({
      message: "Profile picture updated successfully",
      profilePictureUrl: newProfileUrl,
    });
  } catch (error) {
    console.error(error);
    next(
      new CustomError(
        error.message,
        STATUS_CODES.HTTP_500_INTERNAL_SERVER_ERROR
      )
    );
  }
};
