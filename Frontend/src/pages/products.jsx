import { useState, useEffect } from "react";
import axios from "axios";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import TopBar from "../components/TopBar";

import { Link } from "react-router-dom";

import {
  FaSearch,
  FaThLarge,
  FaChevronDown,
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
} from "react-icons/fa";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [search, setSearch] = useState("");
  useEffect(() => {
    axios
      .get("https://mycommerce-backend.vercel.app/products/get")
      .then((response) => {
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.log("Error:", error);
      });

    axios
      .get("https://mycommerce-backend.vercel.app/categories/")
      .then((res) => {
        setCategories(res.data.Categories);
      })
      .catch((error) => {
        console.log("Category Error:", error);
      });
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  const searchedProducts = filteredProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <TopBar />
      <Navbar />

      <section className="bg-gray-100 py-6 sm:py-8 md:py-10 min-h-screen">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-8">
          {/* Page Heading */}
          <div className="mb-5">
            <h1 className="text-2xl sm:text-3xl font-normal text-gray-700">
              All Products
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Explore our collection of products
            </p>
          </div>

          <div className="px-4 sm:px-6 pb-5">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search Bar */}
              <div className="relative flex-1">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none text-sm text-gray-700 placeholder-gray-400 transition-all duration-200 focus:bg-white focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              {/* Category Dropdown */}
              <div className="relative w-full sm:w-64">
                <FaThLarge className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full appearance-none pl-11 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none text-sm text-gray-700 cursor-pointer transition-all duration-200 focus:bg-white focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                >
                  <option value="">All Categories</option>

                  {categories.map((category) => (
                    <option key={category._id} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>

                <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-sm shadow-sm">
            {/* Section Heading */}
            <div className="px-4 sm:px-6 py-5 flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-semibold text-orange-500">
                All Products
              </h2>

              <span className="text-xs sm:text-sm text-gray-500">
                {products.length} Products
              </span>
            </div>

            <div className="border-t border-gray-200"></div>

            {/* Products Grid */}
            <div className="p-3 sm:p-5">
              {products.length === 0 ? (
                <p className="text-center text-gray-500 py-12">
                  No products found.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
                  {searchedProducts.map((product) => (
                    <Link
                      key={product._id}
                      to={`/product/${product._id}`}
                      className="group bg-white border border-gray-100 rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-gray-200"
                    >
                      {/* Product Image */}
                      <div className="relative overflow-hidden bg-gray-50">
                        {product.discount && (
                          <span className="absolute top-2 left-2 z-10 bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-sm">
                            {product.discount} % OFF
                          </span>
                        )}

                        <img
                          src={`https://ecommerce-website-87e8.vercel.app/uploads/${product.image}`}
                          alt={product.name}
                          className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="p-2 sm:p-3">
                        <p className="text-xs text-gray-400 mb-1">
                          {product.category}
                        </p>

                        <h3 className="text-sm sm:text-base line-clamp-2 text-gray-700 min-h-10 transition-colors duration-300 group-hover:text-orange-500">
                          {product.name}
                        </h3>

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
                        <div className="mt-2">
                          <p className="text-orange-500 font-semibold text-sm sm:text-base">
                            Rs. {product.price}
                          </p>

                          {product.oldPrice && (
                            <p className="text-xs sm:text-sm text-gray-400 line-through mt-1">
                              Rs. {product.oldPrice}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Products;
