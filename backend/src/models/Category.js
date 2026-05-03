const mongoose = require("mongoose");
const slugify = require("slugify");
const categorySchema = new mongoose.Schema({
    slug: {
        type: String,
        unique: true,
        trim: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    parent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category", // Reference to the same collection for hierarchical structure
        default: null,
    },
    description: {
        type: String,
        trim: true,
        default: "",
    },
    meta_keyword: {
      type: String,
      trim: true,
      default: "",
    },
    meta_title: {
      type: String,
      trim: true,
      default: "",
    },
    meta_description: {
      type: String,
      trim: true,
      default: "",
    },
    image: {
        type: String,
        default: "user/avatar.png",
        get: (value) => {
          return  `${process.env.BASEURL}/uploads/category/${value}`
        }
    },
    banner: {
      type: String,
      default: "user/avatar.png",
      get: (value) => {
        return (value)? `${process.env.BASEURL}/uploads/category/${value}`:""
      }
    },
    sort_order: {
        type: Number, // For custom sorting
        default: 0,
    },
    customFields: {
        type: Map,
        of: String, // Store custom key-value pairs
    },
    is_feature      : { type: Number, default: 0 },
    status          : { type: Number, default: 1 },
    ancestors: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Category", // To store the hierarchy path
        },
    ],
    deletedAt: { type: Date, default: null },
 
},{
    timestamps: true,
});

// Middleware: Automatically generate a slug from the name
categorySchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});
  
  // Middleware: Update ancestors for hierarchical relationships
categorySchema.pre("save", async function (next) {
  if (this.parent) {
    const parentCategory = await mongoose.model("Category").findById(this.parent);
    if (!parentCategory) {
      throw new Error("Parent category not found");
    }
    this.ancestors = [...parentCategory.ancestors, this.parent];
  } else {
    this.ancestors = [];
  }
  next();
});
  
  // Static Method: Get descendants of a category
categorySchema.statics.getDescendants = async function (categoryId) {
  return this.find({ ancestors: categoryId });
};
  
  // Static Method: Get the full tree of categories
categorySchema.statics.getCategoryTree = async function (where) {
  let categories = await this.find(where,"_id name parent description image is_feature slug");
  categories = JSON.parse(JSON.stringify(categories));
  // console.log("categories",categories);

  return categories
    .filter(r => r.parent == null)
    .map(r => ({ 
      ...r, 
      children : categories
      .filter(rIn => String(rIn.parent) === String(r._id)) 
      .map(rr => ({ 
        ...rr, 
        children : categories.filter(rrIn => String(rrIn.parent) === String(rr._id)) 
      }) )
    }) );
  // const buildTree = (parentId) => {
  //   return categories
  //     .filter((category) => String(category.parent) === String(parentId))
  //     .map((category) => ({
  //       ...category,   children: buildTree(category._id),
  //     }));
  // };

  return buildTree(null); // Start with top-level categories
};

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;
