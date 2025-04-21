// package.routes.js
const express = require("express");
const router = express.Router();
const packageController = require("../../controllers/package/package.controller");

router.post("/", packageController.createPackage);
router.get("/", packageController.getPackages);
router.get("/:id", packageController.getPackageById);
router.patch("/:id", packageController.updatePackage);
router.delete("/:id", packageController.deletePackage);
// router.get("/:id/subscribers", packageController.getSubscribersByPackage);


module.exports = router;
