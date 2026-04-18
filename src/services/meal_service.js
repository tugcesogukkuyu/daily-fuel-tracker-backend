const mealRepository = require("../repositories/meal_repository");

async function getMeals({ userId, date }) {
  return mealRepository.getMealsByUserAndDate(userId, date);
}

async function addMeal({ userId, foodId, mealType, consumedAt }) {
  return mealRepository.createMeal({
    userId,
    foodId,
    mealType,
    consumedAt,
  });
}

async function removeMeal(mealId) {
  return mealRepository.deleteMeal(mealId);
}

module.exports = {
  getMeals,
  addMeal,
  removeMeal,
};
