import Product from "../model/Product.model.js";
import { errorResponse, successResponse } from "../utils/response.js";

// ✅ Create new product (Admin only)
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      size,
      color,
      stock,
      brand,
      isFeatured,
    } = req.body;

    // Handle image upload (single)
    let image = req.file ? req.file.path : "";
    // Handle multiple images (if provided)
    let images = req.files ? req.files.map((f) => f.path) : [];

    const newProduct = await Product.create({
      name,
      description,
      price,
      category,
      size,
      color,
      stock,
      brand,
      isFeatured,
      image,
      images,
      createdBy: req.user?._id, // added by admin
    });

    return successResponse(
      res,
      201,
      "Product created successfully",
      newProduct
    );
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// ✅ Get all products (with filtering, sorting, pagination)
export const getAllProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, size, color, search, sortBy, order } =
      req.query;

    let filter = {};

    if (category) filter.category = category;
    if (size) filter.size = { $in: size.split(",") };
    if (color) filter.color = { $in: color.split(",") };
    if (minPrice || maxPrice)
      filter.price = {
        $gte: Number(minPrice) || 0,
        $lte: Number(maxPrice) || 999999,
      };

    // Search by text
    if (search) filter.$text = { $search: search };

    let sortOptions = {};
    if (sortBy) sortOptions[sortBy] = order === "desc" ? -1 : 1;

    const products = await Product.find(filter).sort(sortOptions).limit(50);

    return successResponse(res, 200, "Products fetched successfully", products);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// ✅ Get single product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return errorResponse(res, 404, "Product not found");

    return successResponse(res, 200, "Product fetched successfully", product);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// ✅ Update product
export const updateProduct = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.file) updateData.image = req.file.path;
    if (req.files) updateData.images = req.files.map((f) => f.path);

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedProduct) return errorResponse(res, 404, "Product not found");

    return successResponse(
      res,
      200,
      "Product updated successfully",
      updatedProduct
    );
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

// ✅ Delete product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) return errorResponse(res, 404, "Product not found");

    return successResponse(res, 200, "Product deleted successfully");
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};
