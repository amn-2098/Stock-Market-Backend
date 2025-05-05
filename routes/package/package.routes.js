// package.routes.js
const express = require("express");
const router = express.Router();
const {
  getPackages,
  updatePackage,
  deletePackage,
  createPackage,
  getPackageById,
} = require("../../controllers/package/package.controller");

router.post("/", createPackage);
router.get("/", getPackages);
router.get("/:id", getPackageById);
router.patch("/:id", updatePackage);
router.delete("/:id", deletePackage);
// router.get("/:id/subscribers", packageController.getSubscribersByPackage);

module.exports = router;
