import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { uploadImageFromBuffer } from "../services/cloudinaryService.js";

// Run AFTER multer's memory-storage `upload.single(fieldName)`.
// Reads req.file.buffer, uploads it to Cloudinary, and attaches the result
// as req.uploadedImage = { url, publicId } for controllers to use.
// If no file was provided, it simply calls next() (useful for optional-avatar updates).
const cloudinaryUpload = (folder = "instagram-clone") =>
  asyncHandler(async (req, res, next) => {
    if (!req.file) return next();

    try {
      const result = await uploadImageFromBuffer(req.file.buffer, folder);
      req.uploadedImage = {
        url: result.secure_url,
        publicId: result.public_id,
      };
      next();
    } catch (error) {
      throw new ApiError(500, "Image upload failed, please try again");
    }
  });

export default cloudinaryUpload;
