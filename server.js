// server.js
import dotenv from "dotenv";
dotenv.config({ path: "./.env" })
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import activityRoutes from "./routes/activityRoutes.js";
import imageRoutes from "./routes/imageRoutes.js";

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
console.log("ENV TEST:", process.env.CLOUDINARY_API_KEY);
app.use("/api/activities", activityRoutes);
app.use("/api/images", imageRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});