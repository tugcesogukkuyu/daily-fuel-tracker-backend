const exerciseRepository = require("../repositories/exercise_repository");

async function getExercises({ userId, date }) {
  return exerciseRepository.getExercisesByUserAndDate(userId, date);
}

async function addExercise({
  userId,
  name,
  category,
  durationMinutes,
  burnedCalories,
  performedAt,
}) {
  return exerciseRepository.createExercise({
    userId,
    name,
    category,
    durationMinutes,
    burnedCalories,
    performedAt,
  });
}

async function removeExercise(exerciseId) {
  return exerciseRepository.deleteExercise(exerciseId);
}

module.exports = {
  getExercises,
  addExercise,
  removeExercise,
};
