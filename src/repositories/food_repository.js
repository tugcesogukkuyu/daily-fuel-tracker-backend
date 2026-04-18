const { query } = require("../config/database");

async function getAllFoods() {
  const result = await query(
    `
    SELECT id, name, category, serving_label, calories, protein, carbs, fat
    FROM foods
    ORDER BY category ASC, name ASC
    `
  );

  return result.rows;
}

module.exports = {
  getAllFoods,
};
