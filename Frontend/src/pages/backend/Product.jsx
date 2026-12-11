import { useState, useEffect } from "react";
import axios from "axios";
import "../../App.css";

function ProductsForm() {
  // States
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("");
  const [review, setReview] = useState("");
  const [isFlashSale, setIsFlashSale] = useState(false);

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // API Base URL
  const API_URL = "https://mycommerce-backend.vercel.app";

  // Get All Products
  const getProducts = async () => {
    try {
      const response = await axios.get(`${API_URL}/get`);

      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Products Fetch Error:", error);
      setError("Unable to fetch products.");
    }
  };

  // Get All Categories
  const getCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/categories/`);

      setCategories(response.data.Categories || []);
    } catch (error) {
      console.error("Categories Fetch Error:", error);
      setError("Unable to fetch categories.");
    }
  };

  // Initial API Calls
  useEffect(() => {
    getProducts();
    getCategories();
  }, []);

  // Reset Form
  const resetForm = () => {
    setName("");
    setPrice("");
    setOldPrice("");
    setDiscount("");
    setImage(null);
    setCategory("");
    setSubCategory("");
    setBrand("");
    setColor("");
    setReview("");
    setIsFlashSale(false);
    setEditId(null);
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !price || !category) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!editId && !image) {
      setError("Please select a product image.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const productData = new FormData();

      productData.append("name", name);
      productData.append("price", price);
      productData.append("oldPrice", oldPrice);
      productData.append("discount", discount);

      if (image) {
        productData.append("image", image);
      }

      productData.append("category", category);
      productData.append("subCategory", subCategory);
      productData.append("brand", brand);
      productData.append("color", color);
      productData.append("review", review);
      productData.append("isFlashSale", String(isFlashSale));

      let response;

      if (editId) {
        // Update Product
        response = await axios.put(`${API_URL}/update/${editId}`, productData);
      } else {
        // Create Product
        response = await axios.post(`${API_URL}/products/create`, productData);
      }

      console.log("Success:", response.data);

      alert(
        editId
          ? "Product updated successfully!"
          : "Product added successfully!",
      );

      resetForm();
      await getProducts();
    } catch (error) {
      console.error("Submit Error:", error);

      setError(
        error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Delete Product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/products/delete/${id}`);

      alert("Product deleted successfully!");

      await getProducts();

      if (editId === id) {
        resetForm();
      }
    } catch (error) {
      console.error("Delete Error:", error);

      alert(error.response?.data?.message || "Unable to delete product.");
    }
  };

  // Edit Product
  const handleEdit = (item) => {
    setEditId(item._id);

    setName(item.name || "");
    setPrice(item.price || "");
    setOldPrice(item.oldPrice || "");
    setDiscount(item.discount || "");
    setCategory(item.category || "");
    setSubCategory(item.subCategory || "");
    setBrand(item.brand || "");
    setColor(item.color || "");
    setReview(item.review || "");
    setIsFlashSale(Boolean(item.isFlashSale));

    // Keep existing image if no new image is selected
    setImage(null);

    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            {editId ? "Update Product" : "Add Product"}
          </h1>

          <p className="text-slate-500 mt-2">Enter product details below</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-5">
            {error}
          </div>
        )}

        {/* Product Form */}
        <form onSubmit={handleSubmit}>
          {/* Product Name */}
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Product Name *
            </label>

            <input
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          {/* Price */}
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Price *
            </label>

            <input
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              min="0"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          {/* Old Price */}
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Old Price
            </label>

            <input
              type="number"
              placeholder="Enter old price"
              value={oldPrice}
              onChange={(e) => setOldPrice(e.target.value)}
              min="0"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          {/* Discount */}
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Discount (%)
            </label>

            <input
              type="number"
              placeholder="Enter discount"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              min="0"
              max="100"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          {/* Product Image */}
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Product Image *
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                setImage(e.target.files?.[0] || null);
              }}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />

            {editId && (
              <p className="text-sm text-gray-500 mt-2">
                Select a new image only if you want to replace the existing
                image.
              </p>
            )}
          </div>

          {/* Category */}
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Category *
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Select Category</option>

              {categories.map((item) => (
                <option value={item.name} key={item._id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sub Category */}
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Sub Category
            </label>

            <input
              type="text"
              placeholder="Enter sub category"
              value={subCategory}
              onChange={(e) => setSubCategory(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          {/* Brand */}
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Brand
            </label>

            <input
              type="text"
              placeholder="Enter brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          {/* Color */}
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Color
            </label>

            <input
              type="text"
              placeholder="Enter color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          {/* Review */}
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Review Rating
            </label>

            <input
              type="number"
              placeholder="Enter review rating"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              min="0"
              max="5"
              step="0.1"
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          {/* Flash Sale */}
          <div className="mb-6 flex items-center gap-3">
            <input
              type="checkbox"
              checked={isFlashSale}
              onChange={(e) => setIsFlashSale(e.target.checked)}
              className="w-4 h-4"
            />

            <label className="text-slate-700 font-semibold">
              Is Flash Sale Product?
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white font-semibold py-3 rounded-lg ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading
              ? "Please Wait..."
              : editId
                ? "Update Product"
                : "Add Product"}
          </button>

          {/* Cancel Edit */}
          {editId && (
            <button
              type="button"
              onClick={resetForm}
              className="w-full mt-3 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 rounded-lg"
            >
              Cancel Edit
            </button>
          )}
        </form>

        {/* Products List */}
        <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-5">
          All Products ({products.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {products.map((item) => (
            <div
              key={item._id}
              className="mt-6 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
            >
              {/* Product Image */}
              <div>
                <img
                  src={
                    item.image
                      ? `https://ecommerce-website-87e8.vercel.app/uploads/${item.image}`
                      : "/placeholder.png"
                  }
                  alt={item.name || "Product"}
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.png";
                  }}
                  className="w-full h-48 object-cover bg-gray-100"
                />

                <div className="p-4">
                  <h2 className="font-bold text-lg text-gray-800">
                    {item.name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {item.category} / {item.subCategory}
                  </p>

                  <p className="text-blue-600 font-bold mt-2">
                    Rs. {item.price}
                  </p>

                  <p className="text-sm text-yellow-600 mt-1">
                    ⭐ {item.review || 0} / 5
                  </p>

                  <div className="flex gap-2 items-center mt-1">
                    <span className="text-sm text-gray-400 line-through">
                      Rs. {item.oldPrice}
                    </span>

                    <span className="text-sm text-green-600 font-semibold">
                      {item.discount || 0}% OFF
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-2">
                    Brand: {item.brand || "N/A"}
                  </p>

                  <p className="text-sm text-gray-500">
                    Color: {item.color || "N/A"}
                  </p>

                  {item.isFlashSale && (
                    <span className="inline-block mt-2 bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full">
                      FLASH SALE
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-4 pb-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <p className="text-center text-gray-500 mt-5">No products found.</p>
        )}
      </div>
    </div>
  );
}

export default ProductsForm;
