import Category from "../models/category.js";

export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    const newCategory = await Category.create({
      name,
      description,
    });

    res.status(201).json({
      message: "Category Created Successfully",
      Category: newCategory,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getCategories = async (req, res) => {
  try {
    const Categories = await Category.find();

    res.status(200).json({
      message: "Categories Fetched Successfully",
      Categories,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true },
    );

    res.status(200).json({
      message: "Entry Updated Successfully",
      Category: updatedCategory,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const deletedCategory = await Category.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Entry Deleted Successfully",
      Category: deletedCategory,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
