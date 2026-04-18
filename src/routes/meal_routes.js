const express = require("express");
const {
  getMeals,
  createMeal,
  deleteMeal,
} = require("../controllers/meal_controller");

const router = express.Router();

router.get("/", getMeals);
router.post("/", createMeal);
router.delete("/:id", deleteMeal);

module.exports = router;
