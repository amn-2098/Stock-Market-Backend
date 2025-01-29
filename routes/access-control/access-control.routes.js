const express = require("express");
const {
  assignPermission,
  getUserPermissions,
} = require("../../controllers/access-control/access-control.controller");
const router = express.Router();

router.post("/permissions", assignPermission);
router.get("/permissions/:userId", getUserPermissions);

module.exports = router;
