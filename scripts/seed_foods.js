const fs = require("fs");
const path = require("path");
const { query, pool } = require("../src/config/database");

const foodsPath = path.join(__dirname, "../src/data/foods.json");

async function seedFoods() {
  const rawData = fs.readFileSync(foodsPath, "utf8");
  const foods = JSON.parse(rawData);

  await query("DELETE FROM foods");

  for (const food of foods) {
    await query(
      `
      INSERT INTO foods (name, category, serving_label, calories, protein, carbs, fat)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      `,
      [
        food.name,
        food.category,
        food.servingLabel,
        food.calories,
        food.protein,
        food.carbs,
        food.fat,
      ]
    );
  }

  console.log(`${foods.length} foods seeded successfully.`);
}

seedFoods()
  .catch((error) => {
    console.error("Foods seed failed:", error.message);
  })
  .finally(async () => {
    await pool.end();
  });
