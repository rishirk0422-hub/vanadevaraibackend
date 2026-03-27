// controllers/activityController.js
import Activity from "../models/Activity.js";

export const getActivities = async (req, res) => {
  const data = await Activity.find();
  res.json(data);
};

export const createActivity = async (req, res) => {
  const { name, slug,description } = req.body;
  const activity = await Activity.create({ name, slug, description });
  res.json(activity);
};