
import { useCart } from "../context/CartContext";
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  FaStar,
  FaShoppingCart,
  FaStarHalfAlt,
  FaRegStar,
} from "react-icons/fa";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import axios from "axios";

function ProductDetail() {
  const { addToCart } = useCart();
  const { id } = useParams();

  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get("https://ecommerce-website-87e8.vercel.app/products/get")
      .then((response) => {
        const foundProduct = response.data.products.find(
          (item) => item._id === id
        );

        setProduct(foundProduct || null);
      })
      .catch((error) => {
        console.log("Product Error:", error);
      });
  }, [id]);






const handleAddToCart = () => {
  axios
    .post(
      "https://ecommerce-website-87e8.vercel.app/add-to-cart",
      {
        product: product,
        quantity: quantity
      },
      {
        withCredentials: true
      }
    )
    .then((response) => {
      console.log(response.data);
      // alert("Product added to cart!");
    })
    .catch((error) => {
      console.log("Cart Error:", error);
    });
};










  if (!product) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-gray-700">
            Product not found
          </h2>

          <Link
            to="/products"
            className="inline-block mt-4 bg-orange-500 text-white px-5 py-2"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <TopBar />
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-6 sm:py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-8">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-500 mb-4">
            Home / {product.category} / {product.name}
          </div>

          <div className="bg-white p-4 sm:p-6 md:p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="flex justify-center">
                <div className="w-full max-w-lg aspect-square overflow-hidden bg-gray-50 group">
                  <img
                    src={`https://ecommerce-website-87e8.vercel.app/uploads/${product.image}`}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Product Details */}
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl text-gray-800">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-1 mt-2">
                  <div className="flex items-center text-yellow-400 text-xs">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star}>
                        {Number(product.review) >= star ? (
                          <FaStar />
                        ) : Number(product.review) >= star - 0.5 ? (
                          <FaStarHalfAlt />
                        ) : (
                          <FaRegStar />
                        )}
                      </span>
                    ))}
                  </div>

                  <span className="text-xs text-gray-400">
                    ({product.review || 0})
                  </span>
                </div>

                {/* Price */}
                <div className="bg-gray-50 p-4 mt-5">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-orange-500 text-2xl sm:text-3xl font-semibold">
                      Rs. {product.price}
                    </span>

                    {product.oldPrice && (
                      <span className="text-gray-400 line-through">
                        Rs. {product.oldPrice}
                      </span>
                    )}

                    {product.discount && (
                      <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-sm">
                        {product.discount} % OFF
                      </span>
                    )}
                  </div>
                </div>

                {/* Product Information */}
                <div className="mt-6 space-y-3 text-sm sm:text-base">
                  <div className="flex">
                    <span className="w-32 text-gray-500">Category:</span>
                    <span className="text-gray-800">
                      {product.category}
                    </span>
                  </div>

                  <div className="flex">
                    <span className="w-32 text-gray-500">Sub Category:</span>
                    <span className="text-gray-800">
                      {product.subCategory}
                    </span>
                  </div>

                  <div className="flex">
                    <span className="w-32 text-gray-500">Brand:</span>
                    <span className="text-gray-800">
                      {product.brand}
                    </span>
                  </div>

                  <div className="flex">
                    <span className="w-32 text-gray-500">Color:</span>
                    <span className="text-gray-800">
                      {product.color}
                    </span>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-3 mt-6">
                  <span className="text-gray-500">Quantity:</span>

                  <div className="flex items-center border border-gray-300">
                    <button
                      onClick={() =>
                        setQuantity((previous) =>
                          previous > 1 ? previous - 1 : 1
                        )
                      }
                      className="px-4 py-2 text-lg hover:bg-gray-100"
                    >
                      -
                    </button>

                    <span className="px-5 py-2 border-x border-gray-300">
                      {quantity}
                    </span>

                    <button
                      onClick={() =>
                        setQuantity((previous) => previous + 1)
                      }
                      className="px-4 py-2 text-lg hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                 <button
  className="flex-1 border border-orange-500 text-orange-500 py-3 flex items-center justify-center gap-2 hover:bg-orange-500 hover:text-white"
  onClick={handleAddToCart}
>
  <FaShoppingCart />
  ADD TO CART
</button>

                  <button className="flex-1 bg-orange-500 text-white py-3 hover:bg-orange-600">
                    BUY NOW
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ProductDetail;
