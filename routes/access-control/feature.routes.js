const express = require("express");
const {
  getFeatures,
  createFeature,
} = require("../../controllers/access-control/feature.controller");
const router = express.Router();

router.get("/", getFeatures);
router.post("/", createFeature);

module.exports = router;
