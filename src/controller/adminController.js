// ================= Admin Controller =================
import tryCatchAsyncMiddleWare from "../middleware/tryCatchAsyncMiddleWare.js";
import AdminModel from "../model/AdminModel.js";
import { STATUS_CODES } from "../utils/statusCodes.js";

// Get all admins (paginated, searchable)
export const getAllAdmins = tryCatchAsyncMiddleWare(async (req, res) => {
  const { page = 1, limit = 10, search = "" } = req.query;

  const query = {};
  if (search) {
    query.$or = [
      { fullName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  const skip = (page - 1) * limit;
  const total = await AdminModel.countDocuments(query);
  const admins = await AdminModel.find(query)
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  res.status(STATUS_CODES.HTTP_200_OK).json({
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
    admins,
  });
});

// Get single admin profile
export const getAdminProfile = tryCatchAsyncMiddleWare(async (req, res) => {
  const { id } = req.params;
  const admin = await AdminModel.findById(id);
  if (!admin)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Admin not found" });
  res.status(STATUS_CODES.HTTP_200_OK).json({ admin });
});

// Update admin profile
export const updateAdminProfile = tryCatchAsyncMiddleWare(async (req, res) => {
  const { id } = req.params;
  const updated = await AdminModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });
  if (!updated)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Admin not found" });
  res
    .status(STATUS_CODES.HTTP_200_OK)
    .json({ message: "Admin updated", admin: updated });
});

// Delete admin
export const deleteAdmin = tryCatchAsyncMiddleWare(async (req, res) => {
  const { id } = req.params;
  const deleted = await AdminModel.findByIdAndDelete(id);
  if (!deleted)
    return res
      .status(STATUS_CODES.HTTP_404_NOT_FOUND)
      .json({ message: "Admin not found" });
  res
    .status(STATUS_CODES.HTTP_200_OK)
    .json({ message: "Admin deleted successfully" });
});
