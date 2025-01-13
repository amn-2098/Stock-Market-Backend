const NewsAndVideo = require("../../modles/newsAndVideo/newsAndVideo.modal");
const upload = require("../../uploads/upload");

exports.createNewsVideo = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      console.error("Upload Error:", err); // Log error
      return res.status(400).json({ error: err.message });
    }

    const {
      host,
      blogTitle,
      subTitle,
      leadPage,
      authorName,
      dateOfPushing,
      isDraft,
    } = req.body;

    const image = req.files?.image
      ? `/uploads/${req.files.image[0].filename}`
      : null;
    const video = req.files?.video
      ? `/uploads/${req.files.video[0].filename}`
      : null;

    try {
      if (!host || !blogTitle || !leadPage || !authorName) {
        return res
          .status(400)
          .json({ message: "Required fields are missing!" });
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
      res
        .status(201)
        .json({ message: "News/Video created successfully", newsVideo });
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

exports.updateNewsVideo = async (req, res) => {
  const { newsId } = req.params;
  const {
    host,
    blogTitle,
    subTitle,
    leadPage,
    authorName,
    dateOfPushing,
    isDraft,
    image,
    video,
  } = req.body;

  if (image || video) {
    upload(req, res, async (err) => {
      if (err) {
        console.error("Upload Error:", err); // Log error
        return res.status(400).json({ error: err.message });
      }

      console.log("Body:", req.body); // Log form data
      console.log("Files:", req.files); // Log uploaded files

      const image = req.files?.image
        ? `/uploads/${req.files.image[0].filename}`
        : null;
      const video = req.files?.video
        ? `/uploads/${req.files.video[0].filename}`
        : null;

      try {
        // Find the existing entry by ID
        const existingNewsVideo = await NewsAndVideo.findById(newsId);

        if (!existingNewsVideo) {
          return res.status(404).json({ message: "News/Video not found!" });
        }

        // Update fields if they are provided
        if (host) existingNewsVideo.host = host;
        if (blogTitle) existingNewsVideo.blogTitle = blogTitle;
        if (subTitle) existingNewsVideo.subTitle = subTitle;
        if (leadPage) existingNewsVideo.leadPage = leadPage;
        if (authorName) existingNewsVideo.authorName = authorName;
        if (dateOfPushing) existingNewsVideo.dateOfPushing = dateOfPushing;
        if (isDraft !== undefined) existingNewsVideo.isDraft = isDraft; // Ensure boolean updates are handled
        if (image) existingNewsVideo.image = image; // Update image if a new one is uploaded
        if (video) existingNewsVideo.video = video; // Update video if a new one is uploaded

        // Save the updated document
        const updatedNewsVideo = await existingNewsVideo.save();

        res.status(200).json({
          message: "News/Video updated successfully",
          updatedNewsVideo,
        });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });
  }

  try {
    // Find the existing entry by ID
    const existingNewsVideo = await NewsAndVideo.findById(newsId);

    if (!existingNewsVideo) {
      return res.status(404).json({ message: "News/Video not found!" });
    }

    // Update fields if they are provided
    if (host) existingNewsVideo.host = host;
    if (blogTitle) existingNewsVideo.blogTitle = blogTitle;
    if (subTitle) existingNewsVideo.subTitle = subTitle;
    if (leadPage) existingNewsVideo.leadPage = leadPage;
    if (authorName) existingNewsVideo.authorName = authorName;
    if (dateOfPushing) existingNewsVideo.dateOfPushing = dateOfPushing;
    if (isDraft !== undefined) existingNewsVideo.isDraft = isDraft; // Ensure boolean updates are handled
    if (image) existingNewsVideo.image = image; // Update image if a new one is uploaded
    if (video) existingNewsVideo.video = video; // Update video if a new one is uploaded

    // Save the updated document
    const updatedNewsVideo = await existingNewsVideo.save();

    res.status(200).json({
      message: "News/Video updated successfully",
      updatedNewsVideo,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.toggleNewsVideoStatus = async (req, res) => {
  const { newsId } = req.params;

  try {
    const newsAndVideo = await NewsAndVideo.findById(newsId);

    if (!newsAndVideo) {
      return res.status(404).json({ message: "News not found!" });
    }

    newsAndVideo.isActive = !newsAndVideo.isActive;
    await newsAndVideo.save();

    res
      .status(200)
      .json({ message: "News status toggled successfully", newsAndVideo });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Toggle deletion status for a news/video entry
exports.deleteNewsVideo = async (req, res) => {
  const { newsId } = req.params;

  try {
    // Find the document by newsId
    const newsAndVideo = await NewsAndVideo.findById(newsId);
    if (!newsAndVideo) {
      return res.status(404).json({ message: "News not found!" });
    }
    
    // Toggle the isDeleted status
    newsAndVideo.isDeleted = !newsAndVideo.isDeleted;
    
    // Save the updated document
    await newsAndVideo.save();

    res.status(200).json({
      message: "News deletion status updated successfully",
      News: newsAndVideo,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};