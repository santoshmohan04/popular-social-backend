import multer from "multer";
import { AppError } from "../utils/errors.js";

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif"
]);

export function createUploadMiddleware({ maxUploadSizeMb }) {
  return multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: maxUploadSizeMb * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
      if (allowedMimeTypes.has(file.mimetype)) {
        cb(null, true);
        return;
      }

      cb(new AppError("Unsupported image type", 400, "UNSUPPORTED_IMAGE_TYPE"));
    }
  });
}
