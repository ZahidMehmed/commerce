import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

function ForYou() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://mycommerce-backend.vercel.app/products/get")
      .then((response) => {
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }, []);

  const latestProducts = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 12);

  return (
    <section
      data-aos="fade-up"
      data-aos-delay="300"
      className="bg-gray-100 py-8 sm:py-10 md:py-12"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-8">
        {/* Section Heading */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">
              Just For You
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Discover our latest products
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {latestProducts.map((product) => (
            <Link
              key={product._id}
              to={`/product/${product._id}`}
              className="group bg-white overflow-hidden rounded-md border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-orange-200"
            >
              {/* Product Image */}
              <div className="relative w-full aspect-square overflow-hidden bg-gray-50">
                <img
                  src={`https://ecommerce-website-87e8.vercel.app/uploads/${product.image}`}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Discount Badge */}
                {product.discount > 0 && (
                  <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-sm">
                    {product.discount}% OFF
                  </span>
                )}
              </div>

              {/* Product Information */}
              <div className="p-2 sm:p-3">
                {/* Category */}
                <p className="text-xs text-gray-400 mb-1 truncate">
                  {product.category}
                </p>

                {/* Product Name */}
                <h3 className="text-sm sm:text-base text-gray-800 leading-5 line-clamp-2 min-h-10 transition-colors duration-300 group-hover:text-orange-500">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="flex items-center gap-2 flex-wrap mt-2">
                  <span className="text-orange-500 text-base sm:text-lg font-semibold">
                    Rs. {product.price}
                  </span>

                  {product.oldPrice > 0 && (
                    <span className="text-gray-400 text-xs sm:text-sm line-through">
                      Rs. {product.oldPrice}
                    </span>
                  )}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mt-3">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star}>
                        {Number(product.review) >= star ? (
                          <FaStar className="text-yellow-400 text-xs sm:text-sm" />
                        ) : Number(product.review) >= star - 0.5 ? (
                          <FaStarHalfAlt className="text-yellow-400 text-xs sm:text-sm" />
                        ) : (
                          <FaRegStar className="text-gray-300 text-xs sm:text-sm" />
                        )}
                      </span>
                    ))}
                  </div>

                  <span className="text-gray-500 text-xs">
                    {product.review} / 5
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More Button */}
        <div className="flex justify-center mt-8">
          <Link
            to="/products"
            className="text-[#1a9cb8] border border-[#1a9cb8] bg-white px-10 sm:px-42! py-3 text-sm font-medium transition-all duration-300 hover:bg-[#1a9cb8] hover:text-white hover:-translate-y-1 hover:shadow-md"
          >
            LOAD MORE
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ForYou;
