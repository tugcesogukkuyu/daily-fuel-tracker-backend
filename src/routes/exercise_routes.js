const express = require("express");
const {
  getExercises,
  getExerciseCatalogSearchResults,
  createExercise,
  deleteExercise,
} = require("../controllers/exercise_controller");

const router = express.Router();

router.get("/catalog/search", getExerciseCatalogSearchResults);
router.get("/", getExercises);
router.post("/", createExercise);
router.delete("/:id", deleteExercise);

module.exports = router;
