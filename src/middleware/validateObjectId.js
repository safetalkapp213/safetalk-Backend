import { isValidObjectId } from "mongoose";

function checkObjectId(req, res, next) {
  if (req.params.id && !isValidObjectId(req.params.id)) {
    res.status(400);
    throw new Error(`Invalid Object of: ${req.params.id}`);
  }
  if (req.params.senderId && !isValidObjectId(req.params.senderId)) {
    res.status(400);
    throw new Error(`Invalid Object of: ${req.params.senderId}`);
  }
  if (req.params.receiverId && !isValidObjectId(req.params.receiverId)) {
    res.status(400);
    throw new Error(`Invalid Object of: ${req.params.receiverId}`);
  }
  next();
}
export default checkObjectId;
