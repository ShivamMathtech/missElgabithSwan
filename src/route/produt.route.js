import express from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controller/product.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

// Public routes
router.get("/", getAllProducts);
router.get("/:id", getProductById);

// Admin protected routes
router.post(
  "/",
  protect,
  adminMiddleware,
  upload.single("image"),
  createProduct
);
router.put(
  "/:id",
  protect,
  adminMiddleware,
  upload.single("image"),
  updateProduct
);
router.delete("/:id", protect, adminMiddleware, deleteProduct);

export default router;
