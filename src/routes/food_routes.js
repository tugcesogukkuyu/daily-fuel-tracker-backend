const express = require("express");
const { getFoods } = require("../controllers/food_controller");

const router = express.Router();

router.get("/", getFoods);

module.exports = router;
