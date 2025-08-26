import express from "express";
import upload from "../config/multer.js";
import {
  createProduct,
  getProducts,
  getProductById,
} from "../controller/productController.js";

const router = express.Router();

router.post("/upload", upload.array("images", 10), createProduct);
router.get("/", getProducts);

export default router;
