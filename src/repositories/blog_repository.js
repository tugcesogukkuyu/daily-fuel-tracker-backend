const { query } = require("../config/database");

async function getAllBlogs() {
  const result = await query(
    `
    SELECT id, slug, title, category, description, cover_color
    FROM blogs
    ORDER BY id ASC
    `
  );

  return result.rows;
}

async function getBlogBySlug(slug) {
  const result = await query(
    `
    SELECT id, slug, title, category, description, cover_color, content
    FROM blogs
    WHERE slug = $1
    LIMIT 1
    `,
    [slug]
  );

  return result.rows[0] || null;
}

module.exports = {
  getAllBlogs,
  getBlogBySlug,
};
