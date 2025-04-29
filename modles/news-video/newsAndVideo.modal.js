const mongoose = require("mongoose");

// Define the schema
const newsAndVideoSchema = new mongoose.Schema(
  {
    hostName: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Host",
      required: true,
    },
    blogTitle: {
      type: String,
      required: true,
      trim: true,
    },
    subTitle: {
      type: String,
      required: false,
      trim: true,
    },
    leadPage: {
      type: String,
      required: false,
    },
    authorName: {
      type: String,
      required: true,
      trim: true,
    },
    dateOfPushing: {
      type: Date,
      default: Date.now,
    },
    image: {
      type: String, // Assuming URL to the image
      required: false,
    },
    video: {
      type: String, // Assuming URL to the video
      required: false,
    },
    isDraft: {
      type: Boolean,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// Create the model
const NewsAndVideo = mongoose.model("NewsAndVideo", newsAndVideoSchema);

module.exports = NewsAndVideo;
