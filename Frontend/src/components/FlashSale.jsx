



import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function FlashSale() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://ecommerce-website-87e8.vercel.app/products/get")
      .then((response) => {
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }, []);

  const flashProducts = [...products]
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 6);

  return (
    <section
      data-aos="fade-up"
      data-aos-delay="100"
      className="bg-gray-100 py-6 sm:py-8 md:py-10"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-8">
        <h2 className="text-2xl sm:text-3xl font-normal text-gray-700 mb-3">
          Flash Sale
        </h2>

        <div className="bg-white">
          <div className="flex justify-between items-center px-4 sm:px-6 py-5">
            <h3 className="text-lg sm:text-xl font-semibold text-orange-500">
              On Sale Now
            </h3>

            <Link
              to="/products"
              className="border border-orange-500 text-orange-500 px-4 sm:px-5 py-2 sm:py-3 text-sm sm:text-base rounded-sm transition-all duration-300 hover:bg-orange-500 hover:text-white hover:-translate-y-0.5 hover:shadow-md active:scale-95"
            >
              SHOP ALL PRODUCTS
            </Link>
          </div>

          <div className="border-t border-gray-200"></div>

          <div className="p-3 sm:p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {flashProducts.map((product) => (
                <Link
                  key={product._id}
                  to={`/product/${product._id}`}
                  className="group bg-white border border-transparent rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-gray-100"
                >
                  {/* Product Image */}
                  <div className="overflow-hidden bg-gray-50">
                    <img
                      src={`https://ecommerce-website-87e8.vercel.app/uploads/${product.image}`}
                      alt={product.name}
                      className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-2 sm:p-3">
                    <h3 className="text-sm sm:text-base line-clamp-2 text-gray-700 transition-colors duration-300 group-hover:text-orange-500">
                      {product.name}
                    </h3>

                    <p className="text-orange-500 font-semibold mt-2">
                      RS. {product.price}
                    </p>

                    <div className="flex gap-1 text-xs sm:text-sm text-gray-400 mt-1">
                      <span className="line-through">
                        {product.oldPrice}
                      </span>

                      <span className="text-black">
                        {product.discount}%
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FlashSale;
