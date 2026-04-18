const { query } = require("../config/database");

async function findUserByEmail(email) {
  const result = await query(
    `
    SELECT id, full_name, email, password_hash
    FROM users
    WHERE email = $1
    LIMIT 1
    `,
    [email]
  );

  return result.rows[0] || null;
}

async function createUser({ fullName, email, passwordHash }) {
  const result = await query(
    `
    INSERT INTO users (full_name, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, full_name, email
    `,
    [fullName, email, passwordHash]
  );

  return result.rows[0];
}

module.exports = {
  findUserByEmail,
  createUser,
};
