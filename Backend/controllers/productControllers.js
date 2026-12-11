import Product from "../models/product.js";
import fs from "fs";
import path from "path";

export const CreateProduct = async (req, res) => {
  try {
    const {
      name,
      price,
      oldPrice,
      discount,
      category,
      subCategory,
      brand,
      color,
      review,
      isFlashSale,
    } = req.body;

    // Check required fields
    if (!name || !price || !category) {
      return res.status(400).json({
        success: false,
        message: "Name, price and category are required.",
      });
    }

    // Check uploaded image
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Product image is required.",
      });
    }

    const newProduct = new Product({
      name,
      price,
      oldPrice,
      discount,
      image: req.file.filename,
      category,
      subCategory,
      brand,
      color,
      review,
      isFlashSale: isFlashSale === "true",
    });

    const savedProduct = await newProduct.save();

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: savedProduct,
    });
  } catch (error) {
    console.error("Create Product Error:", error);

    return res.status(500).json({
      success: false,
      message: "Error creating product",
      error: error.message,
    });
  }
};

export const GetProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully",
      totalProducts: products.length,
      products,
    });
  } catch (error) {
    console.error("Get Products Error:", error);

    return res.status(500).json({
      success: false,
      message: "Error fetching products",
      error: error.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    // Step 1: Find product from MongoDB (without deleting)
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    // Step 2: Get image path
    const imagePath = path.join(process.cwd(), "uploads", product.image);

    // Step 3: Delete image first
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    // Step 4: Delete product from MongoDB
    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Product and image deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Product not deleted",
      error: error.message,
    });
  }
};

export const UpdateProduct = async (req, res) => {
  try {
    const {
      name,
      price,
      oldPrice,
      discount,
      category,
      subCategory,
      brand,
      color,
      review,
      isFlashSale,
    } = req.body;

    // Step 1: Find existing product
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    // Step 2: Prepare updated data
    const updatedData = {
      name,
      price,
      oldPrice,
      discount,
      category,
      subCategory,
      brand,
      color,
      review,
      isFlashSale,
    };

    // Step 3: Check if new image is uploaded
    if (req.file) {
      // Get old image path
      const oldImagePath = path.join(process.cwd(), "uploads", product.image);

      // Delete old image first
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }

      // Save new image filename
      updatedData.image = req.file.filename;
    }

    // Step 4: Update product in MongoDB
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true, runValidators: true },
    );

    res.status(200).json({
      message: "Product updated successfully",
      updatedProduct: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: "Product not updated",
      error: error.message,
    });
  }
};
