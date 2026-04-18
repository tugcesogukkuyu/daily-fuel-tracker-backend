const { query } = require("../config/database");

async function getExercisesByUserAndDate(userId, date) {
  const result = await query(
    `
    SELECT id, name, category, duration_minutes, burned_calories, performed_at
    FROM exercises
    WHERE user_id = $1
      AND DATE(performed_at) = $2
    ORDER BY performed_at DESC
    `,
    [userId, date]
  );

  return result.rows;
}

async function createExercise({
  userId,
  name,
  category,
  durationMinutes,
  burnedCalories,
  performedAt,
}) {
  const result = await query(
    `
    INSERT INTO exercises (
      user_id,
      name,
      category,
      duration_minutes,
      burned_calories,
      performed_at
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING id, user_id, name, category, duration_minutes, burned_calories, performed_at
    `,
    [userId, name, category, durationMinutes, burnedCalories, performedAt]
  );

  return result.rows[0];
}

async function deleteExercise(exerciseId) {
  const result = await query(
    `
    DELETE FROM exercises
    WHERE id = $1
    RETURNING id
    `,
    [exerciseId]
  );

  return result.rows[0] || null;
}

module.exports = {
  getExercisesByUserAndDate,
  createExercise,
  deleteExercise,
};
