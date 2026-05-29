import express from "express";

import upload from "../middleware/uploadMiddleware.js";
import {
  createPost,
  getPosts,
  getPostById,
} from "../controllers/postController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getPosts);
router.get("/:id", getPostById);
router.post("/", verifyToken, upload.single("image"), createPost);

export default router;