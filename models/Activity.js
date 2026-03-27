// models/Activity.js
import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  name: String,
  slug: String,
  description: String,
});

export default mongoose.model("Activity", activitySchema);