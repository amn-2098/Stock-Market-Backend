const NewsAndVideo = require("../../modles/newsAndVideo/newsAndVideo.modal");
const upload = require("../../uploads/upload");

exports.createNewsVideo = async (req, res) => {
    upload(req, res, async (err) => {
      if (err) {
        console.error('Upload Error:', err); // Log error
        return res.status(400).json({ error: err.message });
      }
  
      console.log('Body:', req.body); // Log form data
      console.log('Files:', req.files); // Log uploaded files
  
      const {
        host,
        blogTitle,
        subTitle,
        leadPage,
        authorName,
        dateOfPushing,
        isDraft,
      } = req.body;
  
      const image = req.files?.image ? `http://localhost:5500/uploads/${req.files.image[0].filename}` : null;
      const video = req.files?.video ? `http://localhost:5500/uploads/${req.files.video[0].filename}` : null;

      try {
        if (!host || !blogTitle || !leadPage || !authorName) {
          return res.status(400).json({ message: 'Required fields are missing!' });
        }
  
        const newsVideo = new NewsAndVideo({
          host,
          blogTitle,
          subTitle,
          leadPage,
          authorName,
          dateOfPushing,
          image,
          video,
          isDraft,
        });
  
        await newsVideo.save();
        res.status(201).json({ message: 'News/Video created successfully', newsVideo });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });
  };
  

// Get all news/videos
exports.getNewsVideos = async (req, res) => {
  try {
    const newsVideos = await NewsAndVideo.find();
    res.status(200).json(newsVideos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get a single news/video by ID
exports.getNewsVideoById = async (req, res) => {
  const { id } = req.params;

  try {
    const newsVideo = await NewsAndVideo.findById(id);

    if (!newsVideo) {
      return res.status(404).json({ message: "News/Video not found!" });
    }

    res.status(200).json(newsVideo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update a news/video entry
exports.updateNewsVideo = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    const updatedNewsVideo = await NewsAndVideo.findByIdAndUpdate(id, updates, {
      new: true,
    });

    if (!updatedNewsVideo) {
      return res.status(404).json({ message: "News/Video not found!" });
    }

    res
      .status(200)
      .json({ message: "News/Video updated successfully", updatedNewsVideo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a news/video entry
exports.deleteNewsVideo = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedNewsVideo = await NewsAndVideo.findByIdAndDelete(id);

    if (!deletedNewsVideo) {
      return res.status(404).json({ message: "News/Video not found!" });
    }

    res
      .status(200)
      .json({ message: "News/Video deleted successfully", deletedNewsVideo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
