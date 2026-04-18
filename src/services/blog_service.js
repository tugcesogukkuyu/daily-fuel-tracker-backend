const blogRepository = require("../repositories/blog_repository");

async function getBlogs() {
  return blogRepository.getAllBlogs();
}

async function getBlogDetail(slug) {
  return blogRepository.getBlogBySlug(slug);
}

module.exports = {
  getBlogs,
  getBlogDetail,
};
