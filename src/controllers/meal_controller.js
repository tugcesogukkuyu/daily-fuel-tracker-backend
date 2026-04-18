const mealService = require("../services/meal_service");

async function getMeals(req, res) {
  try {
    const { userId, date } = req.query;

    if (!userId || !date) {
      return res.status(400).json({
        success: false,
        message: "userId and date are required.",
      });
    }

    const meals = await mealService.getMeals({
      userId,
      date,
    });

    return res.status(200).json({
      success: true,
      data: meals,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Meals could not be fetched.",
    });
  }
}

async function createMeal(req, res) {
  try {
    const { userId, foodId, mealType, consumedAt } = req.body;

    if (!userId || !foodId || !mealType || !consumedAt) {
      return res.status(400).json({
        success: false,
        message: "userId, foodId, mealType and consumedAt are required.",
      });
    }

    const meal = await mealService.addMeal({
      userId,
      foodId,
      mealType,
      consumedAt,
    });

    return res.status(201).json({
      success: true,
      data: meal,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Meal could not be created.",
    });
  }
}

async function deleteMeal(req, res) {
  try {
    const { id } = req.params;

    const deletedMeal = await mealService.removeMeal(id);

    if (!deletedMeal) {
      return res.status(404).json({
        success: false,
        message: "Meal not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Meal deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Meal could not be deleted.",
    });
  }
}

module.exports = {
  getMeals,
  createMeal,
  deleteMeal,
};
