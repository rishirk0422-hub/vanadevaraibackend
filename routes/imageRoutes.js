// routes/imageRoutes.js
import express from "express";
import upload from "../middleware/multer.js";
import { uploadImage, getImagesByActivity } from "../controllers/imageController.js";

const router = express.Router();

router.post("/upload", upload.single("image"), uploadImage);
router.get("/:activityId", getImagesByActivity);

export default router;