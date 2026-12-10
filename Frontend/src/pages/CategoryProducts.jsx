
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { FaStar } from "react-icons/fa";
import CategorySidebar from "../components/CategorySidebar";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CategoryProducts() {
  const { category } = useParams();

  const categoryProducts = products.filter(
    (product) => product.category === category,
  );

  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState("");

  const filteredProducts = categoryProducts.filter((product) => {
    const colorMatch =
      selectedColors.length === 0 || selectedColors.includes(product.color);

    const brandMatch =
      selectedBrands.length === 0 || selectedBrands.includes(product.brand);

    const subCategoryMatch =
      selectedSubCategory === "" || product.subCategory === selectedSubCategory;

    return colorMatch && brandMatch && subCategoryMatch;
  });

  return (
    <>
      <TopBar />
      <Navbar />

      <section className="bg-gray-100 py-6 sm:py-8 md:py-10 min-h-screen">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-8">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-normal text-gray-700 mb-5">
            {category}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Sidebar */}
            <CategorySidebar
              categoryProducts={categoryProducts}
              selectedColors={selectedColors}
              setSelectedColors={setSelectedColors}
              selectedBrands={selectedBrands}
              setSelectedBrands={setSelectedBrands}
              selectedSubCategory={selectedSubCategory}
              setSelectedSubCategory={setSelectedSubCategory}
            />

            {/* Products */}
            <div className="lg:col-span-3">
              {filteredProducts.length === 0 ? (
                <div className="bg-white p-8 text-center text-gray-500">
                  No products found.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
                  {filteredProducts.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className="group bg-white border border-transparent overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-gray-100"
                    >
                      {/* Product Image */}
                      <div className="w-full aspect-square overflow-hidden bg-gray-50">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      {/* Product Information */}
                      <div className="p-2 sm:p-3">
                        <h2 className="text-sm sm:text-base text-gray-800 leading-5 line-clamp-2 min-h-10 transition-colors duration-300 group-hover:text-orange-500">
                          {product.name}
                        </h2>

                        <p className="text-orange-500 text-lg sm:text-xl font-medium mt-2">
                          RS. {product.price}
                        </p>

                        {/* Rating */}
                        <div className="flex items-center gap-1 mt-2">
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <FaStar
                                key={star}
                                className="text-yellow-400 text-xs sm:text-sm transition-transform duration-200 group-hover:scale-110"
                              />
                            ))}
                          </div>

                          <span className="text-gray-400 text-xs">
                            {product.review}
                          </span>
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

export default CategoryProducts;
