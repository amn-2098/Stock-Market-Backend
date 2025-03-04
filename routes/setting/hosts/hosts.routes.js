const express = require("express");
const {
  createHost,
  getHosts,
  getHostById,
  updateHost,
  deleteHost,
} = require("../../../controllers/setting/hosts/hosts.controller");

const router = express.Router();

router.post("/", createHost);
router.get("/", getHosts);
router.get("/:id", getHostById);
router.patch("/:id", updateHost);
router.delete("/:id", deleteHost);

module.exports = router;
