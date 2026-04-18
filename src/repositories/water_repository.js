const { query } = require("../config/database");

async function getWaterLogByUserAndDate(userId, date) {
  const result = await query(
    `
    SELECT id, user_id, log_date, consumed_milliliter, target_milliliter
    FROM water_logs
    WHERE user_id = $1
      AND log_date = $2
    LIMIT 1
    `,
    [userId, date]
  );

  return result.rows[0] || null;
}

async function createWaterLog({
  userId,
  logDate,
  consumedMilliliter,
  targetMilliliter,
}) {
  const result = await query(
    `
    INSERT INTO water_logs (
      user_id,
      log_date,
      consumed_milliliter,
      target_milliliter
    )
    VALUES ($1, $2, $3, $4)
    RETURNING id, user_id, log_date, consumed_milliliter, target_milliliter
    `,
    [userId, logDate, consumedMilliliter, targetMilliliter]
  );

  return result.rows[0];
}

async function updateWaterLog({
  userId,
  logDate,
  consumedMilliliter,
  targetMilliliter,
}) {
  const result = await query(
    `
    UPDATE water_logs
    SET consumed_milliliter = $3,
        target_milliliter = $4
    WHERE user_id = $1
      AND log_date = $2
    RETURNING id, user_id, log_date, consumed_milliliter, target_milliliter
    `,
    [userId, logDate, consumedMilliliter, targetMilliliter]
  );

  return result.rows[0] || null;
}

module.exports = {
  getWaterLogByUserAndDate,
  createWaterLog,
  updateWaterLog,
};
