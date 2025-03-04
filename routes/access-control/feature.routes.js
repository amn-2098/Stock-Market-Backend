const express = require("express");
const {
  createFeature,
  getFeatures,
} = require("../../controllers/access-control/feature.controller");
const router = express.Router();

router.post("/", createFeature);
router.get("/", getFeatures);

module.exports = router;
