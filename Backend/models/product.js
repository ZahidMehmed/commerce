import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  oldPrice: {
    type: Number,
  },

  discount: {
    type: Number,
  },

  image: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  subCategory: {
    type: String,
  },

  brand: {
    type: String,
  },

  color: {
    type: String,
  },

  review: {
    type: Number,
    default: 0,
  },

  isFlashSale: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);

export default Product;
