const { query } = require("../config/database");

async function getMealsByUserAndDate(userId, date) {
  const result = await query(
    `
    SELECT
      meals.id,
      meals.meal_type,
      meals.consumed_at,
      foods.id AS food_id,
      foods.name,
      foods.category,
      foods.serving_label,
      foods.calories,
      foods.protein,
      foods.carbs,
      foods.fat
    FROM meals
    INNER JOIN foods ON foods.id = meals.food_id
    WHERE meals.user_id = $1
      AND DATE(meals.consumed_at) = $2
    ORDER BY meals.consumed_at DESC
    `,
    [userId, date]
  );

  return result.rows;
}

async function createMeal({ userId, foodId, mealType, consumedAt }) {
  const result = await query(
    `
    INSERT INTO meals (user_id, food_id, meal_type, consumed_at)
    VALUES ($1, $2, $3, $4)
    RETURNING id, user_id, food_id, meal_type, consumed_at
    `,
    [userId, foodId, mealType, consumedAt]
  );

  return result.rows[0];
}

async function deleteMeal(mealId) {
  const result = await query(
    `
    DELETE FROM meals
    WHERE id = $1
    RETURNING id
    `,
    [mealId]
  );

  return result.rows[0] || null;
}

module.exports = {
  getMealsByUserAndDate,
  createMeal,
  deleteMeal,
};
