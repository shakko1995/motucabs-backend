import mongoose from "mongoose";

/* ---------------------------------------
✅ SECTION SCHEMA — Dynamic reusable blocks
----------------------------------------*/
const sectionSchema = new mongoose.Schema({
  blockType: {
    type: String,
    enum: [
      "heading",
      "paragraph",
      "image",
      //"quote",
      "list",
      "code",
      "highlight",
      "table"
    ],
    required: true
  },

  // --- Generic Content ---
  heading: { type: String },
  headingType: {
    type: String,
    enum: ["h1", "h2", "h3", "h4", "h5", "h6"],
    default: "h2"
  },
  subheading: { type: String },
  paragraph: { type: String },
  paragraphAlign: {
    type: String,
    enum: ["left", "center", "right", "justify"],
    default: "left"
  },

  // --- Image Block ---
  image: { type: String },
  imageTitle: { type: String },
  imageAltText: { type: String },
  imageCaption: { type: String },

  // --- Quote Block ---
  //quoteText: { type: String },
  //quoteAuthor: { type: String },

  // --- List Block ---
  listItems: [{ type: String }],
  listType: { type: String, enum: ["ordered", "unordered"], default: "unordered" },

  // --- Code Block ---
  codeLanguage: { type: String },
  codeContent: { type: String },

  // --- Highlight Block ---
  highlightText: { type: String },
  highlightColor: { type: String, default: "#fff7cc" },

  // --- Table Block ---
  tableData: {
    headers: [{ type: String }],
    rows: [[{ type: String }]],
  },

  order: { type: Number, default: 0 },
});

/* ---------------------------------------
✅ BLOG SCHEMA — Full CMS-Style Blog
----------------------------------------*/
const blogSchema = new mongoose.Schema(
  {
    // ✅ Basic Info
    title: { type: String, required: true },
    subtitle: { type: String },
    slug: { type: String, required: true, unique: true },

    // ✅ Expanded Category List
    category: { 
      type: String, 
      enum: [
        "Travel",
        "Festival",
        "Events",
        "Offers",
        "Guides",
        "Tips",
        "Technology",
        "Company Updates",
        "News",
        "Stories",
        "Lifestyle",
        "Culture",
        "Occasions",
        "Announcements",
        "Destinations",
        "Tourism",
        "Partnerships",
        "Adventure",
        "Luxury Travel",
        "Other"
      ],
      required: true
    },
    tags: [String],

    // ✅ SEO Meta
    metaTitle: String,
    metaDescription: String,
    metaKeywords: [String],
    metaRobots: { type: String, default: "index, follow" },

    // ✅ OG / Social
    metaOgTitle: String,
    metaOgDescription: String,
    metaOgImage: String,

    // ✅ Banner
    bannerImage: String,
    bannerAltText: String,
    bannerTitle: String,
    bannerAlign: {
      type: String,
      enum: ["left", "center", "right"],
      default: "center"
    },

    // ✅ Dynamic Content Sections
    sections: [sectionSchema],

    // ✅ Author Info
    authorName: { type: String, default: "Admin" },
    authorAvatar: { type: String },
    authorBio: { type: String },

    // ✅ Read Time, Published Date
    readTime: { type: String },
    publishedDate: { type: Date, default: Date.now },

    // ✅ Visibility & Analytics
    isPublished: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    viewCount: { type: Number, default: 0 },

    // ✅ Admin Notes
    adminNotes: { type: String }
  },
  { timestamps: true }
);

/* ---------------------------------------
✅ Indexes for search and performance
----------------------------------------*/
blogSchema.index({ slug: 1 });
blogSchema.index({ category: 1 });
blogSchema.index({ isPublished: 1 });
blogSchema.index({ title: "text", metaDescription: "text", tags: "text" });

export default mongoose.model("Blog", blogSchema);


// import mongoose from "mongoose";

// /* ---------------------------------------
// ✅ SECTION SCHEMA — Dynamic reusable blocks
// ----------------------------------------*/
// const sectionSchema = new mongoose.Schema({
//   blockType: {
//     type: String,
//     enum: [
//       "heading",
//       "paragraph",
//       "image",
//       "list",
//       "code",
//       "highlight",
//       "table"
//     ],
//     required: true
//   },
//   heading: { type: String },
//   headingType: { type: String, enum: ["h1","h2","h3","h4","h5","h6"], default: "h2" },
//   subheading: { type: String },
//   paragraph: { type: String },
//   paragraphAlign: { type: String, enum: ["left","center","right","justify"], default: "left" },
//   image: { type: String },
//   imageTitle: { type: String },
//   imageAltText: { type: String },
//   imageCaption: { type: String },
//   listItems: [{ type: String }],
//   listType: { type: String, enum: ["ordered","unordered"], default: "unordered" },
//   codeLanguage: { type: String },
//   codeContent: { type: String },
//   highlightText: { type: String },
//   highlightColor: { type: String, default: "#fff7cc" },
//   tableData: {
//     headers: [{ type: String }],
//     rows: [[{ type: String }]]
//   },
//   order: { type: Number, default: 0 }
// });

// /* ---------------------------------------
// ✅ BLOG SCHEMA — Full CMS + Dynamic Categories
// ----------------------------------------*/
// const blogSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     subtitle: { type: String },
//     slug: { type: String, required: true, unique: true },

//     /* Dynamic Category embedded in blog */
//     category: {
//       name: { type: String, required: true },       // Category name
//       slug: { type: String, required: true },       // URL-friendly
//       description: { type: String },               // Optional description
//       metaTitle: { type: String },                 // SEO meta title
//       metaDescription: { type: String },           // SEO meta description
//       metaKeywords: [String],                      // SEO meta keywords
//       isActive: { type: Boolean, default: true }   // Active or inactive
//     },

//     tags: [String],

//     /* SEO */
//     metaTitle: String,
//     metaDescription: String,
//     metaKeywords: [String],
//     metaRobots: { type: String, default: "index, follow" },

//     /* OG / Social */
//     metaOgTitle: String,
//     metaOgDescription: String,
//     metaOgImage: String,

//     /* Banner */
//     bannerImage: String,
//     bannerAltText: String,
//     bannerTitle: String,
//     bannerAlign: { type: String, enum: ["left","center","right"], default: "center" },

//     /* Dynamic Sections */
//     sections: [sectionSchema],

//     /* Author Info */
//     authorName: { type: String, default: "Admin" },
//     authorAvatar: { type: String },
//     authorBio: { type: String },

//     readTime: { type: String },
//     publishedDate: { type: Date, default: Date.now },

//     isPublished: { type: Boolean, default: true },
//     isFeatured: { type: Boolean, default: false },
//     viewCount: { type: Number, default: 0 },

//     adminNotes: { type: String }
//   },
//   { timestamps: true }
// );

// /* ---------------------------------------
// ✅ Indexes for search and performance
// ----------------------------------------*/
// blogSchema.index({ slug: 1 });
// blogSchema.index({ "category.name": 1 });
// blogSchema.index({ isPublished: 1 });
// blogSchema.index({ title: "text", metaDescription: "text", tags: "text" });

// export default mongoose.model("Blog", blogSchema);




// import mongoose from "mongoose";

// /* ---------------------------------------
// ✅ SECTION SCHEMA — Dynamic reusable blocks
// ----------------------------------------*/
// const sectionSchema = new mongoose.Schema({
//   blockType: {
//     type: String,
//     enum: [
//       "heading",
//       "paragraph",
//       "image",
//       "list",
//       "code",
//       "highlight",
//       "table"
//     ],
//     required: true
//   },
//   heading: { type: String },
//   headingType: { type: String, enum: ["h1","h2","h3","h4","h5","h6"], default: "h2" },
//   subheading: { type: String },
//   paragraph: { type: String },
//   paragraphAlign: { type: String, enum: ["left","center","right","justify"], default: "left" },
//   image: { type: String },
//   imageTitle: { type: String },
//   imageAltText: { type: String },
//   imageCaption: { type: String },
//   listItems: [{ type: String }],
//   listType: { type: String, enum: ["ordered","unordered"], default: "unordered" },
//   codeLanguage: { type: String },
//   codeContent: { type: String },
//   highlightText: { type: String },
//   highlightColor: { type: String, default: "#fff7cc" },
//   tableData: {
//     headers: [{ type: String }],
//     rows: [[{ type: String }]]
//   },
//   order: { type: Number, default: 0 }
// });

// /* ---------------------------------------
// ✅ CATEGORY SCHEMA — Separate collection
// ----------------------------------------*/
// const categorySchema = new mongoose.Schema({
//   name: { 
//     type: String, 
//     required: true,
//     unique: true,
//     trim: true
//   },
//   slug: { 
//     type: String, 
//     required: true, 
//     unique: true,
//     trim: true
//   },
//   description: { type: String, default: "" },
//   metaTitle: { type: String },
//   metaDescription: { type: String },
//   metaKeywords: [String],
//   metaRobots: { type: String, default: "index, follow" },
//   metaOgTitle: String,
//   metaOgDescription: String,
//   metaOgImage: String,
//   categoryImage: String,
//   categoryImageAlt: String,
//   isActive: { type: Boolean, default: true },
//   order: { type: Number, default: 0 }
// }, { timestamps: true });

// /* ---------------------------------------
// ✅ BLOG SCHEMA — Category embedded
// ----------------------------------------*/
// const blogSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     subtitle: { type: String },
//     slug: { type: String, required: true, unique: true },
//     category: {
//       name: { type: String, required: true },
//       slug: { type: String, required: true },
//       description: { type: String, default: "" },
//       metaTitle: { type: String },
//       metaDescription: { type: String },
//       metaKeywords: [String],
//       metaRobots: { type: String, default: "index, follow" },
//       metaOgTitle: String,
//       metaOgDescription: String,
//       metaOgImage: String,
//       categoryImage: String,
//       categoryImageAlt: String,
//       isActive: { type: Boolean, default: true },
//       order: { type: Number, default: 0 }
//     },
//     tags: [String],
//     metaTitle: String,
//     metaDescription: String,
//     metaKeywords: [String],
//     metaRobots: { type: String, default: "index, follow" },
//     metaOgTitle: String,
//     metaOgDescription: String,
//     metaOgImage: String,
//     bannerImage: String,
//     bannerAltText: String,
//     bannerTitle: String,
//     bannerAlign: { type: String, enum: ["left","center","right"], default: "center" },
//     sections: [sectionSchema],
//     authorName: { type: String, default: "Admin" },
//     authorAvatar: { type: String },
//     authorBio: { type: String },
//     readTime: { type: String },
//     publishedDate: { type: Date, default: Date.now },
//     isPublished: { type: Boolean, default: true },
//     isFeatured: { type: Boolean, default: false },
//     viewCount: { type: Number, default: 0 },
//     adminNotes: { type: String }
//   },
//   { timestamps: true }
// );

// /* ---------------------------------------
// ✅ Indexes
// ----------------------------------------*/
// blogSchema.index({ slug: 1 });
// blogSchema.index({ "category.name": 1 });
// blogSchema.index({ "category.slug": 1 });
// blogSchema.index({ isPublished: 1 });
// blogSchema.index({ title: "text", metaDescription: "text", tags: "text" });

// categorySchema.index({ slug: 1 });
// categorySchema.index({ name: 1 });
// categorySchema.index({ isActive: 1 });

// export const Blog = mongoose.model("Blog", blogSchema);
// export const Category = mongoose.model("Category", categorySchema);
// export default Blog;
