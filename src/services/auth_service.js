const userRepository = require("../repositories/user_repository");
const { hashPassword, comparePassword } = require("../utils/password");
const { createToken } = require("../utils/token");

async function registerUser({ fullName, email, password }) {
  const existingUser = await userRepository.findUserByEmail(email);

  if (existingUser) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }

  const passwordHash = await hashPassword(password);

  const newUser = await userRepository.createUser({
    fullName,
    email,
    passwordHash,
  });

  const token = createToken({
    userId: newUser.id,
    email: newUser.email,
  });

  return {
    user: newUser,
    token,
  };
}

async function loginUser({ email, password }) {
  const user = await userRepository.findUserByEmail(email);

  if (!user) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const isPasswordValid = await comparePassword(password, user.password_hash);

  if (!isPasswordValid) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const token = createToken({
    userId: user.id,
    email: user.email,
  });

  return {
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
    },
    token,
  };
}

module.exports = {
  registerUser,
  loginUser,
};
