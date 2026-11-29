import express from "express";
import {
  createUploadImageHandler,
  createGetSingleImageHandler
} from "../controllers/imageController.js";
import { getPosts, uploadPost } from "../controllers/postController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { validateBody, validateQuery } from "../middleware/validate.js";
import authRoutes from './authRoutes.js';
import { createPostSchema } from "../schemas/postSchema.js";
import { listPostsQuerySchema } from "../schemas/feedSchema.js";

export function createV1Router({ upload, getBucket, getFilesCollection }) {
  const router = express.Router();

  router.use('/auth', authRoutes);

  router.get("/", (req, res) => {
    res.status(200).json({
      success: true,
      data: "Hello TheWebDev"
    });
  });

  router.post("/upload/image", ...createUploadImageHandler(upload, getBucket));
  router.get(
    "/images/single",
    createGetSingleImageHandler(getBucket, getFilesCollection)
  );
  router.post(
    "/upload/post",
    validateBody(createPostSchema),
    asyncHandler(uploadPost)
  );
  router.get("/posts", validateQuery(listPostsQuerySchema), asyncHandler(getPosts));

  return router;
}
