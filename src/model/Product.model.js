import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      index: true, // improves query speed for category filters
    },
    size: {
      type: [String],
      enum: ["XS", "S", "M", "L", "XL", "XXL"],
      default: [],
    },
    color: {
      type: [String],
      default: [],
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "Stock cannot be negative"],
    },
    image: {
      type: String,
      default: "", // store filename or full URL
    },
    images: {
      type: [String], // multiple image URLs
      default: [],
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    brand: {
      type: String,
      default: "Generic",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // reference to admin who created it
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

// Create a compound index for faster search and filter
productSchema.index({ name: "text", description: "text", category: 1 });

const Product = mongoose.model("Product", productSchema);
export default Product;
