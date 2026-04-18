const foodRepository = require("../repositories/food_repository");

async function getFoods() {
  return foodRepository.getAllFoods();
}

module.exports = {
  getFoods,
};
