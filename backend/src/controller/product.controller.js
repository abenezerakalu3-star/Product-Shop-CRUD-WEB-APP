import mongoose from "mongoose";
import Product from "../model/product.model.js";

async function fetchProduct(_, res) {
  try {
    const response = await Product.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: response,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}
async function fetchOneProduct(req, res) {
  const { id } = req.params;
  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({
        success: false,
        message: "Invalid product id",
      });
    }
    const response = await Product.findById(id);
    res.status(200).json({
      success: true,
      data: response,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}
async function createProduct(req, res) {
  const { title, description, image, price } = req.body;
  try {
    if (!title || !description || !price) {
      return res.status(400).json({
        success: false,
        message: "title or description filed are missing",
      });
    }
    const newProduct = new Product({ title, description, image, price });
    await newProduct.save();
    res.status(200).json({
      success: true,
      message: "Created note successfully",
      data: newProduct,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}
async function updateProduct(req, res) {
  const { title, description, image, price } = req.body;
  const { id } = req.params;
  try {
    if (!title || !description || !price) {
      return res.status(400).json({
        success: false,
        message: "title or description filed are missing",
      });
    }
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({
        success: false,
        message: "Invalid product id",
      });
    }
    const response = await Product.findByIdAndUpdate(
      id,
      { title, description, image, price },
      { new: true },
    );
    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: response,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

async function deleteProduct(req, res) {
  const { id } = req.params;
  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product id",
      });
    }
    const response = await Product.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

export {
  fetchProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  fetchOneProduct,
};
