import Product from "../models/product.js";
import path from "path";
import { deleteFiles } from "../utils/fileHelper.js";

export const createProduct = async (req, res) => {
  const { title, description, sku, price, specifications } = req.body;
  const files = req.files || [];

  if (files.length < 2) {
    deleteFiles(files);
    return res.status(400).json({ message: "Upload at least 2 images" });
  }
  if (!title) {
    deleteFiles(files);
    return res.status(400).json({ message: "title is required" });
  }
  if (!price) {
    deleteFiles(files);
    return res.status(400).json({ message: "price is required" });
  }

  let specObj = null;
  try {
    specObj = specifications ? JSON.parse(specifications) : null;
  } catch (e) {
    deleteFiles(files);
    return res
      .status(400)
      .json({ message: "specifications must be valid JSON" });
  }

  const imgUrls = files.map(
    (f) => `${process.env.BASE_URL}/uploads/${path.basename(f.path)}`
  );

  try {
    const product = new Product({
      title,
      description,
      images: imgUrls,
      variants: [
        {
          sku,
          price: Number(price),
          specifications: specObj,
          images: imgUrls,
        },
      ],
    });

    await product.validate();
    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    deleteFiles(files);
    res.status(500).json({ message: err.message });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
