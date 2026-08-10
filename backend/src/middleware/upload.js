import multer from "multer";

// Use memory storage; the buffer is uploaded to Cloudinary manually in the
// uploadToCloudinary middleware below. This avoids relying on third-party
// storage-engine packages that lag behind the Cloudinary SDK's major versions.
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

export default upload;
