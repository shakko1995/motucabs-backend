import Blog from "../models/Blog.js";
import slugify from "slugify";

/* -----------------------------------------
   ✅ Create Blog
----------------------------------------- */
export const createBlog = async (req, res) => {
  try {
    const {
      title,
      subtitle,
      category,
      tags,
      metaTitle,
      metaDescription,
      metaKeywords,
      metaRobots,
      metaOgTitle,
      metaOgDescription,
      metaOgImage,
      bannerImage,
      bannerAltText,
      bannerTitle,
      bannerAlign,
      sections,
      authorName,
      authorAvatar,
      authorBio,
      readTime,
      isPublished,
      isFeatured,
      adminNotes,
    } = req.body;

    const slug = slugify(title, { lower: true, strict: true });

    // Prevent duplicate slug
    const existing = await Blog.findOne({ slug });
    if (existing) {
      return res.status(400).json({ success: false, message: "Slug already exists!" });
    }

    const blog = await Blog.create({
      title,
      subtitle,
      slug,
      category,
      tags,
      metaTitle,
      metaDescription,
      metaKeywords,
      metaRobots,
      metaOgTitle,
      metaOgDescription,
      metaOgImage,
      bannerImage,
      bannerAltText,
      bannerTitle,
      bannerAlign,
      sections,
      authorName,
      authorAvatar,
      authorBio,
      readTime,
      isPublished,
      isFeatured,
      adminNotes,
    });

    res.status(201).json({ success: true, message: "Blog created successfully", blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* -----------------------------------------
   ✅ Get All Blogs (with filters + pagination)
----------------------------------------- */
export const getAllBlogs = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      search,
      featured,
      published,
    } = req.query;

    const query = {};

    if (category) query.category = category;
    if (featured) query.isFeatured = featured === "true";
    if (published) query.isPublished = published === "true";

    if (search) {
      query.$text = { $search: search };
    }

    const skip = (page - 1) * limit;
    const total = await Blog.countDocuments(query);
    const blogs = await Blog.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      blogs,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* -----------------------------------------
   ✅ Get Single Blog by Slug
----------------------------------------- */
export const getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const blog = await Blog.findOne({ slug, isPublished: true });

    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    // Increment view count
    blog.viewCount += 1;
    await blog.save();

    res.status(200).json({ success: true, blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* -----------------------------------------
   ✅ Update Blog
----------------------------------------- */
export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // If title is updated, regenerate slug
    if (updates.title) {
      updates.slug = slugify(updates.title, { lower: true, strict: true });
    }

    const blog = await Blog.findByIdAndUpdate(id, updates, { new: true });

    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    res.status(200).json({ success: true, message: "Blog updated successfully", blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* -----------------------------------------
   ✅ Delete Blog
----------------------------------------- */
export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findByIdAndDelete(id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    res.status(200).json({ success: true, message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* -----------------------------------------
   ✅ Get Featured Blogs
----------------------------------------- */
export const getFeaturedBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ isFeatured: true, isPublished: true })
      .sort({ createdAt: -1 })
      .limit(6);
    res.status(200).json({ success: true, blogs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* -----------------------------------------
   ✅ Get Recent Blogs
----------------------------------------- */
export const getRecentBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .limit(5);
    res.status(200).json({ success: true, blogs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



// import Blog from "../models/Blog.js";
// import slugify from "slugify";

// /* -----------------------------------------
//    ✅ Create Blog
// ----------------------------------------- */
// export const createBlog = async (req, res) => {
//   try {
//     const {
//       title,
//       subtitle,
//       category, // now an object { name, slug, description, metaTitle, metaDescription, metaKeywords, isActive }
//       tags,
//       metaTitle,
//       metaDescription,
//       metaKeywords,
//       metaRobots,
//       metaOgTitle,
//       metaOgDescription,
//       metaOgImage,
//       bannerImage,
//       bannerAltText,
//       bannerTitle,
//       bannerAlign,
//       sections,
//       authorName,
//       authorAvatar,
//       authorBio,
//       readTime,
//       isPublished,
//       isFeatured,
//       adminNotes,
//     } = req.body;

//     if (!title) return res.status(400).json({ success: false, message: "Title is required" });
//     if (!category || !category.name) return res.status(400).json({ success: false, message: "Category name is required" });

//     // Generate slugs
//     const blogSlug = slugify(title, { lower: true, strict: true });
//     const categorySlug = category.slug || slugify(category.name, { lower: true, strict: true });

//     // Prevent duplicate blog slug
//     const existingBlog = await Blog.findOne({ slug: blogSlug });
//     if (existingBlog) {
//       return res.status(400).json({ success: false, message: "Blog slug already exists!" });
//     }

//     const blog = await Blog.create({
//       title,
//       subtitle,
//       slug: blogSlug,
//       category: {
//         name: category.name,
//         slug: categorySlug,
//         description: category.description || "",
//         metaTitle: category.metaTitle || "",
//         metaDescription: category.metaDescription || "",
//         metaKeywords: category.metaKeywords || [],
//         isActive: category.isActive ?? true,
//       },
//       tags,
//       metaTitle,
//       metaDescription,
//       metaKeywords,
//       metaRobots,
//       metaOgTitle,
//       metaOgDescription,
//       metaOgImage,
//       bannerImage,
//       bannerAltText,
//       bannerTitle,
//       bannerAlign,
//       sections,
//       authorName,
//       authorAvatar,
//       authorBio,
//       readTime,
//       isPublished,
//       isFeatured,
//       adminNotes,
//     });

//     res.status(201).json({ success: true, message: "Blog created successfully", blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* -----------------------------------------
//    ✅ Get All Blogs (with filters + pagination)
// ----------------------------------------- */
// export const getAllBlogs = async (req, res) => {
//   try {
//     const {
//       page = 1,
//       limit = 10,
//       category, // can be category name or slug
//       search,
//       featured,
//       published,
//     } = req.query;

//     const query = {};

//     if (category) query["category.name"] = category; // search by category name
//     if (featured) query.isFeatured = featured === "true";
//     if (published) query.isPublished = published === "true";
//     if (search) query.$text = { $search: search };

//     const skip = (page - 1) * limit;
//     const total = await Blog.countDocuments(query);
//     const blogs = await Blog.find(query)
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(Number(limit));

//     res.status(200).json({
//       success: true,
//       total,
//       page: Number(page),
//       pages: Math.ceil(total / limit),
//       blogs,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* -----------------------------------------
//    ✅ Get Single Blog by Slug
// ----------------------------------------- */
// export const getBlogBySlug = async (req, res) => {
//   try {
//     const { slug } = req.params;
//     const blog = await Blog.findOne({ slug, isPublished: true });
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

//     // Increment view count
//     blog.viewCount += 1;
//     await blog.save();

//     res.status(200).json({ success: true, blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* -----------------------------------------
//    ✅ Update Blog
// ----------------------------------------- */
// export const updateBlog = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updates = req.body;

//     // Regenerate slug if title is updated
//     if (updates.title) {
//       updates.slug = slugify(updates.title, { lower: true, strict: true });
//     }

//     // Update category if provided
//     if (updates.category) {
//       const cat = updates.category;
//       updates.category = {
//         name: cat.name,
//         slug: cat.slug || slugify(cat.name, { lower: true, strict: true }),
//         description: cat.description || "",
//         metaTitle: cat.metaTitle || "",
//         metaDescription: cat.metaDescription || "",
//         metaKeywords: cat.metaKeywords || [],
//         isActive: cat.isActive ?? true,
//       };
//     }

//     const blog = await Blog.findByIdAndUpdate(id, updates, { new: true });
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

//     res.status(200).json({ success: true, message: "Blog updated successfully", blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* -----------------------------------------
//    ✅ Delete Blog
// ----------------------------------------- */
// export const deleteBlog = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const blog = await Blog.findByIdAndDelete(id);
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
//     res.status(200).json({ success: true, message: "Blog deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* -----------------------------------------
//    ✅ Get Featured Blogs
// ----------------------------------------- */
// export const getFeaturedBlogs = async (req, res) => {
//   try {
//     const blogs = await Blog.find({ isFeatured: true, isPublished: true })
//       .sort({ createdAt: -1 })
//       .limit(6);
//     res.status(200).json({ success: true, blogs });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* -----------------------------------------
//    ✅ Get Recent Blogs
// ----------------------------------------- */
// export const getRecentBlogs = async (req, res) => {
//   try {
//     const blogs = await Blog.find({ isPublished: true })
//       .sort({ createdAt: -1 })
//       .limit(5);
//     res.status(200).json({ success: true, blogs });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };




// import Blog, { Category } from "../models/Blog.js";
// import slugify from "slugify";

// /* ==========================================
//    📁 CATEGORY CONTROLLERS
// =========================================== */

// export const createCategory = async (req, res) => {
//   try {
//     const { name, description, metaTitle, metaDescription, metaKeywords, metaRobots, metaOgTitle, metaOgDescription, metaOgImage, categoryImage, categoryImageAlt, isActive, order } = req.body;

//     if (!name) return res.status(400).json({ success: false, message: "Category name is required" });

//     const slug = slugify(name, { lower: true, strict: true });
//     const existingCategory = await Category.findOne({ $or: [{ slug }, { name }] });
    
//     if (existingCategory) return res.status(400).json({ success: false, message: "Category name or slug already exists" });

//     const category = await Category.create({
//       name, slug, description: description || "", metaTitle, metaDescription, metaKeywords: metaKeywords || [],
//       metaRobots: metaRobots || "index, follow", metaOgTitle, metaOgDescription, metaOgImage,
//       categoryImage, categoryImageAlt, isActive: isActive ?? true, order: order || 0
//     });

//     res.status(201).json({ success: true, message: "Category created successfully", category });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getAllCategories = async (req, res) => {
//   try {
//     const { page = 1, limit = 20, isActive, search } = req.query;
//     const query = {};

//     if (isActive !== undefined) query.isActive = isActive === "true";
//     if (search) query.$or = [{ name: { $regex: search, $options: "i" } }, { description: { $regex: search, $options: "i" } }];

//     const skip = (page - 1) * limit;
//     const total = await Category.countDocuments(query);
//     const categories = await Category.find(query).sort({ order: 1, name: 1 }).skip(skip).limit(Number(limit));

//     const categoriesWithCount = await Promise.all(
//       categories.map(async (cat) => {
//         const blogCount = await Blog.countDocuments({ "category.slug": cat.slug, isPublished: true });
//         return { ...cat.toObject(), blogCount };
//       })
//     );

//     res.status(200).json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), categories: categoriesWithCount });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getActiveCategories = async (req, res) => {
//   try {
//     const categories = await Category.find({ isActive: true }).sort({ order: 1, name: 1 }).select("name slug description categoryImage categoryImageAlt");
//     res.status(200).json({ success: true, categories });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getCategoryBySlug = async (req, res) => {
//   try {
//     const { slug } = req.params;
//     const category = await Category.findOne({ slug, isActive: true });
    
//     if (!category) return res.status(404).json({ success: false, message: "Category not found" });

//     const blogs = await Blog.find({ "category.slug": slug, isPublished: true }).sort({ createdAt: -1 })
//       .select("title subtitle slug bannerImage bannerAltText readTime publishedDate authorName viewCount tags category");

//     res.status(200).json({ success: true, category: { ...category.toObject(), blogCount: blogs.length }, blogs });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getCategoryById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const category = await Category.findById(id);
//     if (!category) return res.status(404).json({ success: false, message: "Category not found" });

//     const blogCount = await Blog.countDocuments({ "category.slug": category.slug });
//     res.status(200).json({ success: true, category: { ...category.toObject(), blogCount } });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const updateCategory = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updates = req.body;

//     const oldCategory = await Category.findById(id);
//     if (!oldCategory) return res.status(404).json({ success: false, message: "Category not found" });

//     if (updates.name) {
//       updates.slug = slugify(updates.name, { lower: true, strict: true });
//       const existingCategory = await Category.findOne({ slug: updates.slug, _id: { $ne: id } });
//       if (existingCategory) return res.status(400).json({ success: false, message: "Category name conflicts with existing category" });
//     }

//     const category = await Category.findByIdAndUpdate(id, updates, { new: true, runValidators: true });

//     // Update in all blogs
//     const updateFields = {};
//     if (updates.name) updateFields["category.name"] = category.name;
//     if (updates.slug) updateFields["category.slug"] = category.slug;
//     if (updates.description !== undefined) updateFields["category.description"] = category.description;
//     if (updates.metaTitle !== undefined) updateFields["category.metaTitle"] = category.metaTitle;
//     if (updates.metaDescription !== undefined) updateFields["category.metaDescription"] = category.metaDescription;
//     if (updates.metaKeywords !== undefined) updateFields["category.metaKeywords"] = category.metaKeywords;
//     if (updates.categoryImage !== undefined) updateFields["category.categoryImage"] = category.categoryImage;
//     if (updates.categoryImageAlt !== undefined) updateFields["category.categoryImageAlt"] = category.categoryImageAlt;
//     if (updates.isActive !== undefined) updateFields["category.isActive"] = category.isActive;

//     if (Object.keys(updateFields).length > 0) {
//       await Blog.updateMany({ "category.slug": oldCategory.slug }, { $set: updateFields });
//     }

//     res.status(200).json({ success: true, message: "Category updated successfully", category });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const deleteCategory = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const category = await Category.findById(id);
//     if (!category) return res.status(404).json({ success: false, message: "Category not found" });

//     const blogCount = await Blog.countDocuments({ "category.slug": category.slug });
//     if (blogCount > 0) return res.status(400).json({ success: false, message: `Cannot delete category. ${blogCount} blog(s) are using this category.` });

//     await Category.findByIdAndDelete(id);
//     res.status(200).json({ success: true, message: "Category deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const toggleCategoryStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const category = await Category.findById(id);
//     if (!category) return res.status(404).json({ success: false, message: "Category not found" });

//     category.isActive = !category.isActive;
//     await category.save();

//     await Blog.updateMany({ "category.slug": category.slug }, { $set: { "category.isActive": category.isActive } });

//     res.status(200).json({ success: true, message: `Category ${category.isActive ? 'activated' : 'deactivated'} successfully`, category });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// /* ==========================================
//    📝 BLOG CONTROLLERS
// =========================================== */

// export const createBlog = async (req, res) => {
//   try {
//     const { title, subtitle, categorySlug, tags, metaTitle, metaDescription, metaKeywords, metaRobots, metaOgTitle, metaOgDescription, metaOgImage, bannerImage, bannerAltText, bannerTitle, bannerAlign, sections, authorName, authorAvatar, authorBio, readTime, isPublished, isFeatured, adminNotes } = req.body;

//     if (!title) return res.status(400).json({ success: false, message: "Title is required" });
//     if (!categorySlug) return res.status(400).json({ success: false, message: "Category is required" });

//     const categoryData = await Category.findOne({ slug: categorySlug, isActive: true });
//     if (!categoryData) return res.status(400).json({ success: false, message: "Invalid or inactive category" });

//     const blogSlug = slugify(title, { lower: true, strict: true });
//     const existingBlog = await Blog.findOne({ slug: blogSlug });
//     if (existingBlog) return res.status(400).json({ success: false, message: "Blog slug already exists!" });

//     const blog = await Blog.create({
//       title, subtitle, slug: blogSlug,
//       category: {
//         name: categoryData.name, slug: categoryData.slug, description: categoryData.description,
//         metaTitle: categoryData.metaTitle, metaDescription: categoryData.metaDescription,
//         metaKeywords: categoryData.metaKeywords, metaRobots: categoryData.metaRobots,
//         metaOgTitle: categoryData.metaOgTitle, metaOgDescription: categoryData.metaOgDescription,
//         metaOgImage: categoryData.metaOgImage, categoryImage: categoryData.categoryImage,
//         categoryImageAlt: categoryData.categoryImageAlt, isActive: categoryData.isActive, order: categoryData.order
//       },
//       tags, metaTitle, metaDescription, metaKeywords, metaRobots, metaOgTitle, metaOgDescription, metaOgImage,
//       bannerImage, bannerAltText, bannerTitle, bannerAlign, sections, authorName, authorAvatar, authorBio,
//       readTime, isPublished, isFeatured, adminNotes
//     });

//     res.status(201).json({ success: true, message: "Blog created successfully", blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getAllBlogs = async (req, res) => {
//   try {
//     const { page = 1, limit = 10, category, search, featured, published, tag } = req.query;
//     const query = {};

//     if (category) query["category.slug"] = category;
//     if (featured !== undefined) query.isFeatured = featured === "true";
//     if (published !== undefined) query.isPublished = published === "true";
//     if (tag) query.tags = { $in: [tag] };
//     if (search) query.$or = [{ title: { $regex: search, $options: "i" } }, { subtitle: { $regex: search, $options: "i" } }, { metaDescription: { $regex: search, $options: "i" } }];

//     const skip = (page - 1) * limit;
//     const total = await Blog.countDocuments(query);
//     const blogs = await Blog.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit));

//     res.status(200).json({ success: true, total, page: Number(page), pages: Math.ceil(total / limit), blogs });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getBlogBySlug = async (req, res) => {
//   try {
//     const { slug } = req.params;
//     const blog = await Blog.findOne({ slug, isPublished: true });
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

//     blog.viewCount += 1;
//     await blog.save();

//     res.status(200).json({ success: true, blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getBlogById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const blog = await Blog.findById(id);
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
//     res.status(200).json({ success: true, blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const updateBlog = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updates = req.body;

//     if (updates.title) {
//       const newSlug = slugify(updates.title, { lower: true, strict: true });
//       const existingBlog = await Blog.findOne({ slug: newSlug, _id: { $ne: id } });
//       if (existingBlog) return res.status(400).json({ success: false, message: "Blog slug conflicts" });
//       updates.slug = newSlug;
//     }

//     if (updates.categorySlug) {
//       const categoryData = await Category.findOne({ slug: updates.categorySlug, isActive: true });
//       if (!categoryData) return res.status(400).json({ success: false, message: "Invalid or inactive category" });

//       updates.category = {
//         name: categoryData.name, slug: categoryData.slug, description: categoryData.description,
//         metaTitle: categoryData.metaTitle, metaDescription: categoryData.metaDescription,
//         metaKeywords: categoryData.metaKeywords, categoryImage: categoryData.categoryImage,
//         categoryImageAlt: categoryData.categoryImageAlt, isActive: categoryData.isActive, order: categoryData.order
//       };
//       delete updates.categorySlug;
//     }

//     const blog = await Blog.findByIdAndUpdate(id, updates, { new: true });
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

//     res.status(200).json({ success: true, message: "Blog updated successfully", blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const deleteBlog = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const blog = await Blog.findByIdAndDelete(id);
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
//     res.status(200).json({ success: true, message: "Blog deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getFeaturedBlogs = async (req, res) => {
//   try {
//     const { limit = 6 } = req.query;
//     const blogs = await Blog.find({ isFeatured: true, isPublished: true }).sort({ createdAt: -1 }).limit(Number(limit));
//     res.status(200).json({ success: true, blogs });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getRecentBlogs = async (req, res) => {
//   try {
//     const { limit = 5 } = req.query;
//     const blogs = await Blog.find({ isPublished: true }).sort({ createdAt: -1 }).limit(Number(limit));
//     res.status(200).json({ success: true, blogs });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getRelatedBlogs = async (req, res) => {
//   try {
//     const { slug } = req.params;
//     const { limit = 4 } = req.query;
//     const currentBlog = await Blog.findOne({ slug, isPublished: true });
//     if (!currentBlog) return res.status(404).json({ success: false, message: "Blog not found" });

//     const relatedBlogs = await Blog.find({ "category.slug": currentBlog.category.slug, isPublished: true, _id: { $ne: currentBlog._id } })
//       .sort({ createdAt: -1 }).limit(Number(limit));

//     res.status(200).json({ success: true, blogs: relatedBlogs });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const togglePublishStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const blog = await Blog.findById(id);
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

//     blog.isPublished = !blog.isPublished;
//     await blog.save();

//     res.status(200).json({ success: true, message: `Blog ${blog.isPublished ? 'published' : 'unpublished'}`, blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const toggleFeaturedStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const blog = await Blog.findById(id);
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

//     blog.isFeatured = !blog.isFeatured;
//     await blog.save();

//     res.status(200).json({ success: true, message: `Blog ${blog.isFeatured ? 'featured' : 'unfeatured'}`, blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getAllTags = async (req, res) => {
//   try {
//     const tags = await Blog.distinct("tags", { isPublished: true });
//     res.status(200).json({ success: true, tags: tags.sort() });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };