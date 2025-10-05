// import express from "express";
// import {
//   createBlog,
//   getAllBlogs,
//   getBlogBySlug,
//   updateBlog,
//   deleteBlog,
//   getFeaturedBlogs,
//   getRecentBlogs,
// } from "../controllers/blogController.js";

// const router = express.Router();

// // Public
// router.get("/", getAllBlogs);
// router.get("/featured", getFeaturedBlogs);
// router.get("/recent", getRecentBlogs);
// router.get("/:slug", getBlogBySlug);

// // Admin
// router.post("/", createBlog);
// router.put("/:id", updateBlog);
// router.delete("/:id", deleteBlog);

// export default router;


import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
  getFeaturedBlogs,
  getRecentBlogs,
} from "../controllers/blogController.js";

const router = express.Router();

/* --------------------------------------
   🔹 Public Routes
----------------------------------------*/
// Get all blogs (with optional filters & pagination)
router.get("/", getAllBlogs);

// Get featured blogs
router.get("/featured", getFeaturedBlogs);

// Get recent blogs
router.get("/recent", getRecentBlogs);

// Get single blog by slug
router.get("/:slug", getBlogBySlug);

/* --------------------------------------
   🔹 Admin Routes
----------------------------------------*/
// Create a new blog (admin)
router.post("/", createBlog);

// Update a blog by ID (admin)
router.put("/:id", updateBlog);

// Delete a blog by ID (admin)
router.delete("/:id", deleteBlog);

/* --------------------------------------
   🔹 Optional Future Category Routes
----------------------------------------*/
// Example: admin can create categories independently in the future
// router.post("/category", createCategory);
// router.get("/categories", getAllCategories);

export default router;




// import express from "express";
// import {
//   createCategory,
//   getAllCategories,
//   getActiveCategories,
//   getCategoryBySlug,
//   getCategoryById,
//   updateCategory,
//   deleteCategory,
//   toggleCategoryStatus,
//   createBlog,
//   getAllBlogs,
//   getBlogBySlug,
//   getBlogById,
//   updateBlog,
//   deleteBlog,
//   getFeaturedBlogs,
//   getRecentBlogs,
//   getRelatedBlogs,
//   togglePublishStatus,
//   toggleFeaturedStatus,
//   getAllTags
// } from "../controllers/blogController.js";

// const router = express.Router();

// /* ==========================================
//    📁 CATEGORY ROUTES
// =========================================== */
// router.get("/categories/active", getActiveCategories);
// router.get("/categories", getAllCategories);
// router.get("/categories/slug/:slug", getCategoryBySlug);
// router.get("/categories/:id", getCategoryById);
// router.post("/categories", createCategory);
// router.put("/categories/:id", updateCategory);
// router.patch("/categories/:id/toggle-status", toggleCategoryStatus);
// router.delete("/categories/:id", deleteCategory);

// /* ==========================================
//    📝 BLOG ROUTES
// =========================================== */
// router.get("/blogs", getAllBlogs);
// router.get("/blogs/featured", getFeaturedBlogs);
// router.get("/blogs/recent", getRecentBlogs);
// router.get("/blogs/tags/all", getAllTags);
// router.get("/blogs/related/:slug", getRelatedBlogs);
// router.get("/blogs/admin/:id", getBlogById);
// router.get("/blogs/:slug", getBlogBySlug);
// router.post("/blogs", createBlog);
// router.put("/blogs/:id", updateBlog);
// router.patch("/blogs/:id/toggle-publish", togglePublishStatus);
// router.patch("/blogs/:id/toggle-featured", toggleFeaturedStatus);
// router.delete("/blogs/:id", deleteBlog);

// export default router;

