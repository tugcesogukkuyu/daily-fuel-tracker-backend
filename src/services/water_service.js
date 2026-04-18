const waterRepository = require("../repositories/water_repository");

async function getWaterLog({ userId, date }) {
  const waterLog = await waterRepository.getWaterLogByUserAndDate(userId, date);

  if (!waterLog) {
    return {
      user_id: Number(userId),
      log_date: date,
      consumed_milliliter: 0,
      target_milliliter: 2000,
    };
  }

  return waterLog;
}

async function saveWaterLog({
  userId,
  date,
  consumedMilliliter,
  targetMilliliter,
}) {
  const existingLog = await waterRepository.getWaterLogByUserAndDate(userId, date);

  if (!existingLog) {
    return waterRepository.createWaterLog({
      userId,
      logDate: date,
      consumedMilliliter,
      targetMilliliter,
    });
  }

  return waterRepository.updateWaterLog({
    userId,
    logDate: date,
    consumedMilliliter,
    targetMilliliter,
  });
}

module.exports = {
  getWaterLog,
  saveWaterLog,
};
