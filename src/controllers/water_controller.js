const waterService = require("../services/water_service");

async function getWaterLog(req, res) {
  try {
    const { userId, date } = req.query;

    if (!userId || !date) {
      return res.status(400).json({
        success: false,
        message: "userId and date are required.",
      });
    }

    const waterLog = await waterService.getWaterLog({
      userId,
      date,
    });

    return res.status(200).json({
      success: true,
      data: waterLog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Water log could not be fetched.",
    });
  }
}

async function updateWaterLog(req, res) {
  try {
    const { userId, date, consumedMilliliter, targetMilliliter } = req.body;

    if (
      !userId ||
      !date ||
      consumedMilliliter === undefined ||
      targetMilliliter === undefined
    ) {
      return res.status(400).json({
        success: false,
        message:
          "userId, date, consumedMilliliter and targetMilliliter are required.",
      });
    }

    const waterLog = await waterService.saveWaterLog({
      userId,
      date,
      consumedMilliliter,
      targetMilliliter,
    });

    return res.status(200).json({
      success: true,
      data: waterLog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Water log could not be updated.",
    });
  }
}

module.exports = {
  getWaterLog,
  updateWaterLog,
};
