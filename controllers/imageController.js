// controllers/imageController.js
import Image from "../models/Image.js";

export const uploadImage = async (req, res) => {
  const { activityId } = req.body;

  const image = await Image.create({
    activity: activityId,
    imageUrl: req.file.path,
  });

  res.json(image);
};

export const getImagesByActivity = async (req, res) => {
  const images = await Image.find({ activity: req.params.activityId });
  res.json(images);
};