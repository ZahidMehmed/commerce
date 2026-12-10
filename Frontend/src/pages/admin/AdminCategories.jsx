

import { useState, useEffect } from "react";
import axios from "axios";
import CategoryModal from "./CategoryModal";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [viewCategory, setViewCategory] = useState(null);

  // Get All Categories
  const getCategories = async () => {
    try {
      const response = await axios.get(
        "https://ecommerce-website-87e8.vercel.app/categories/"
      );

      setCategories(response.data.Categories);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  // Edit Category
  const handleEdit = (category) => {
    setEditCategory(category);
    setShowForm(true);
  };

  // Delete Category
  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(
        `https://ecommerce-website-87e8.vercel.app/categories/${id}`
      );

      console.log(response.data);
      getCategories();
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  // Fetch Categories on Page Load
  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="w-full min-w-0">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
            Categories
          </h1>

          <p className="text-sm md:text-base text-slate-500 mt-2">
            Manage your store categories
          </p>
        </div>

        <button
          onClick={() => {
            setEditCategory(null);
            setShowForm(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg w-full sm:w-auto"
        >
          + Add Category
        </button>
      </div>

      {/* Total Categories */}
      <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm mb-6">
        <p className="text-slate-500">Total Categories</p>

        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-2">
          {categories.length}
        </h2>
      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white w-full max-w-lg rounded-xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl sm:text-2xl font-bold">
                {editCategory ? "Edit Category" : "Add Category"}
              </h2>

              <button
                onClick={() => {
                  setShowForm(false);
                  setEditCategory(null);
                }}
                className="text-2xl text-gray-500"
              >
                &times;
              </button>
            </div>

            <CategoryModal
              onClose={() => {
                setShowForm(false);
                setEditCategory(null);
              }}
              getCategories={getCategories}
              editCategory={editCategory}
            />
          </div>
        </div>
      )}

      {/* View Category Modal */}
      {viewCategory && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white w-full max-w-lg rounded-xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl sm:text-2xl font-bold">
                Category Details
              </h2>

              <button
                onClick={() => setViewCategory(null)}
                className="text-2xl text-gray-500"
              >
                &times;
              </button>
            </div>

            <div className="space-y-3 wrap-break-word">
              <p>
                <strong>Name:</strong> {viewCategory.name}
              </p>

              <p>
                <strong>Description:</strong> {viewCategory.description}
              </p>
            </div>

            <button
              onClick={() => setViewCategory(null)}
              className="w-full bg-blue-600 text-white py-3 rounded-lg mt-6"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Categories List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">

        {categories.map((category) => (
          <div
            key={category._id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 sm:p-5 border-b"
          >

            <div className="min-w-0">
              <h3 className="font-semibold text-slate-800 wrap-break-word">
                {category.name}
              </h3>

              <p className="text-sm text-slate-500 mt-1 wrap-break-word">
                {category.description}
              </p>
            </div>

            <div className="flex items-center gap-5 shrink-0">
              <button
                onClick={() => setViewCategory(category)}
                className="text-blue-600 hover:text-blue-800"
              >
                <FaEye size={18} />
              </button>

              <button
                onClick={() => handleEdit(category)}
                className="text-green-600 hover:text-green-800"
              >
                <FaEdit size={18} />
              </button>

              <button
                onClick={() => handleDelete(category._id)}
                className="text-red-600 hover:text-red-800"
              >
                <FaTrash size={17} />
              </button>
            </div>

          </div>
        ))}

        {categories.length === 0 && (
          <p className="text-center text-slate-500 p-8">
            No categories found.
          </p>
        )}

      </div>
    </div>
  );
}

export default AdminCategories;
