const express = require("express");
const {
  getWaterLog,
  updateWaterLog,
} = require("../controllers/water_controller");

const router = express.Router();

router.get("/", getWaterLog);
router.put("/", updateWaterLog);

module.exports = router;
