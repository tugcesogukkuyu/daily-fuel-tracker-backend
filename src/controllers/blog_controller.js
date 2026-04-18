const blogService = require("../services/blog_service");

async function getBlogs(req, res) {
  try {
    const blogs = await blogService.getBlogs();

    res.status(200).json({
      success: true,
      data: blogs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Blogs could not be fetched.",
    });
  }
}

async function getBlogBySlug(req, res) {
  try {
    const { slug } = req.params;
    const blog = await blogService.getBlogDetail(slug);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: blog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Blog detail could not be fetched.",
    });
  }
}

module.exports = {
  getBlogs,
  getBlogBySlug,
};
