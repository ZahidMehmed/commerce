






import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get("https://ecommerce-website-87e8.vercel.app/categories/")
      .then((res) => {
        setCategories(res.data.Categories);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <section
      data-aos="fade-up"
      data-aos-delay="200"
      className="bg-gray-100 py-6 sm:py-8 md:py-10"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 md:px-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {categories.map((category) => (
            <Link
              key={category._id}
              to={`/category/${category.name}`}
              className="group bg-white border border-gray-100 px-3 py-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-orange-100"
            >
              <p className="text-sm font-semibold text-gray-700 group-hover:text-orange-500">
                {category.name}
              </p>

              <p className="text-xs mt-2 text-gray-500">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;


