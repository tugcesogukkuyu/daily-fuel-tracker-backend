const {
  getExercises: getExercisesFromService,
  addExercise,
  removeExercise,
} = require("../services/exercise_service");
const {
  searchExerciseCatalog,
} = require("../services/exercise_catalog_service");

async function getExercises(req, res) {
  try {
    const { userId, date } = req.query;

    if (!userId || !date) {
      return res.status(400).json({
        success: false,
        message: "userId and date are required.",
      });
    }

    const exercises = await getExercisesFromService({
      userId,
      date,
    });

    return res.status(200).json({
      success: true,
      data: exercises,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Exercises could not be fetched.",
    });
  }
}

async function getExerciseCatalogSearchResults(req, res) {
  try {
    const { q = "" } = req.query;
    const exerciseCatalog = await searchExerciseCatalog(q);

    return res.status(200).json({
      success: true,
      data: exerciseCatalog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Egzersiz kataloğu alınırken bir hata oluştu.",
      error: error.message,
    });
  }
}

async function createExercise(req, res) {
  try {
    const {
      userId,
      name,
      category,
      durationMinutes,
      burnedCalories,
      performedAt,
    } = req.body;

    if (
      !userId ||
      !name ||
      !category ||
      !durationMinutes ||
      !burnedCalories ||
      !performedAt
    ) {
      return res.status(400).json({
        success: false,
        message:
          "userId, name, category, durationMinutes, burnedCalories and performedAt are required.",
      });
    }

    const exercise = await addExercise({
      userId,
      name,
      category,
      durationMinutes,
      burnedCalories,
      performedAt,
    });

    return res.status(201).json({
      success: true,
      data: exercise,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Exercise could not be created.",
    });
  }
}

async function deleteExercise(req, res) {
  try {
    const { id } = req.params;

    const deletedExercise = await removeExercise(id);

    if (!deletedExercise) {
      return res.status(404).json({
        success: false,
        message: "Exercise not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Exercise deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Exercise could not be deleted.",
    });
  }
}

module.exports = {
  getExercises,
  getExerciseCatalogSearchResults,
  createExercise,
  deleteExercise,
};
