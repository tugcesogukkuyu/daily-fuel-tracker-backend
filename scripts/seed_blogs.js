const { query, pool } = require("../src/config/database");
const blogsData = require("../src/data/blogs_data");

async function seedBlogs() {
  await query("DELETE FROM blogs");

  for (const blog of blogsData) {
    await query(
      `
      INSERT INTO blogs (slug, title, category, description, cover_color, content)
      VALUES ($1, $2, $3, $4, $5, $6)
      `,
      [
        blog.slug,
        blog.title,
        blog.category,
        blog.description,
        blog.coverColor,
        JSON.stringify(blog.content),
      ]
    );
  }

  console.log(`${blogsData.length} blogs seeded successfully.`);
}

seedBlogs()
  .catch((error) => {
    console.error("Blogs seed failed:", error.message);
  })
  .finally(async () => {
    await pool.end();
  });
