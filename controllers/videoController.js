import Video from "../models/Video.js";

// Get all videos
export const getVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ postedAt: -1 });
    res.json({ videos });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Add new video
export const addVideo = async (req, res) => {
  try {
    const { title, youtubeUrl } = req.body;
    const video = new Video({ title, youtubeUrl });
    await video.save();
    res.status(201).json(video);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
