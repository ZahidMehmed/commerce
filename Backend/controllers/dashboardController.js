
import Category from "../models/category.js";
import Product from "../models/product.js";
import Order from "../models/Order.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalCategories = await Category.countDocuments();
    const totalOrders = await Order.countDocuments();

    res.json({
      totalProducts,
      totalCategories,
      totalOrders,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
