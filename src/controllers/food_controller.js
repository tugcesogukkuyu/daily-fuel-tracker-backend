const foodService = require("../services/food_service");

async function getFoods(req, res) {
  try {
    const foods = await foodService.getFoods();

    res.status(200).json({
      success: true,
      data: foods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Foods could not be fetched.",
    });
  }
}

module.exports = {
  getFoods,
};
