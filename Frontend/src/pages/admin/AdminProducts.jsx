
import { useState, useEffect } from "react";
import axios from "axios";
import ProductModal from "./ProductModal";
import ProductViewModal from "./ProductViewModal";
import {
  FaEye,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);

  // Get Products
  const getProducts = async () => {
    try {
      const response = await axios.get(
        "https://ecommerce-website-87e8.vercel.app/products/get"
      );

      setProducts(response.data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const [editProduct, setEditProduct] = useState(null);

  const handleEdit = (product) => {
    setEditProduct(product);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    axios
      .delete(`https://ecommerce-website-87e8.vercel.app/products/delete/${id}`)
      .then((response) => {
        console.log(response.data);
        getProducts();
      })
      .catch((error) => {
        console.log("Delete Error:", error);
      });
  };

  // Load Products
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="w-full min-w-0">

      {/* Heading and Add Button */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">

        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
            Products
          </h1>

          <p className="text-sm md:text-base text-slate-500 mt-2">
            Manage your store products
          </p>
        </div>

        <button
          onClick={() => {
            setEditProduct(null);
            setShowForm(true);
          }}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg w-full sm:w-auto"
        >
          + Add Product
        </button>

      </div>

      {/* Product Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4">

          <div className="bg-white w-full max-w-2xl rounded-xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-xl sm:text-2xl font-bold">
                {editProduct ? "Edit Product" : "Add Product"}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="text-2xl text-gray-500"
              >
                &times;
              </button>

            </div>

            <ProductModal
              onClose={() => {
                setShowForm(false);
                setEditProduct(null);
              }}
              getProducts={getProducts}
              editProduct={editProduct}
            />

          </div>

        </div>
      )}

      {viewProduct && (
        <ProductViewModal
          product={viewProduct}
          onClose={() => setViewProduct(null)}
        />
      )}

      {/* Product List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">

        {products.map((product) => (
          <div
            key={product._id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 sm:p-5 border-b"
          >

            {/* Product Image and Details */}
            <div className="flex items-center gap-3 sm:gap-5 min-w-0">

              <img
                src={`https://ecommerce-website-87e8.vercel.app/uploads/${product.image}`}
                alt={product.name}
                className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-lg shrink-0"
              />

              <div className="min-w-0">
                <h3 className="font-semibold text-slate-800 wrap-break-word">
                  {product.name}
                </h3>

                <p className="text-sm text-slate-500">
                  {product.category}
                </p>

                <p className="text-xs text-slate-400">
                  {product.subCategory}
                </p>
              </div>

            </div>

            {/* Price and Discount */}
            <div className="flex items-center justify-between sm:block sm:ml-auto sm:mr-6">

              <p className="font-semibold">
                Rs. {product.price}
              </p>

              <p className="text-sm text-green-600">
                {product.discount}% OFF
              </p>

            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-5">

              <button
                onClick={() => setViewProduct(product)}
                className="text-blue-600 hover:text-blue-800"
              >
                <FaEye size={18} />
              </button>

              <button
                onClick={() => handleEdit(product)}
                className="text-green-600 hover:text-green-800"
              >
                <FaEdit size={18} />
              </button>

              <button
                onClick={() => handleDelete(product._id)}
                className="text-red-600 hover:text-red-800"
              >
                <FaTrash size={17} />
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminProducts;
