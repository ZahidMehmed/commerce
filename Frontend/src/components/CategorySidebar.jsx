

function CategorySidebar({
  categoryProducts,
  selectedColors,
  setSelectedColors,
  selectedBrands,
  setSelectedBrands,
  selectedSubCategory,
  setSelectedSubCategory,
}) {
  const subCategories = [
    ...new Set(categoryProducts.map((product) => product.subCategory)),
  ];

  const brands = [...new Set(categoryProducts.map((product) => product.brand))];

  const colors = [...new Set(categoryProducts.map((product) => product.color))];

  function handleColor(color) {
    setSelectedColors((previous) =>
      previous.includes(color)
        ? previous.filter((item) => item !== color)
        : [...previous, color],
    );
  }

  function handleBrand(brand) {
    setSelectedBrands((previous) =>
      previous.includes(brand)
        ? previous.filter((item) => item !== brand)
        : [...previous, brand],
    );
  }

  return (
    <aside className="bg-white p-4 h-fit">
      {/* Categories */}
      <div className="mb-6">
        <h2 className="font-semibold text-gray-700 mb-3">Categories</h2>

        <p
          onClick={() => setSelectedSubCategory("")}
          className="text-sm text-gray-600 mb-2 cursor-pointer hover:text-orange-500"
        >
          All
        </p>

        {subCategories.map((subCategory) => (
          <p
            key={subCategory}
            onClick={() => setSelectedSubCategory(subCategory)}
            className={`text-sm mb-2 cursor-pointer ${
              selectedSubCategory === subCategory
                ? "text-orange-500 font-semibold"
                : "text-gray-600 hover:text-orange-500"
            }`}
          >
            {subCategory}
          </p>
        ))}
      </div>

      {/* Colors */}
      <div className="mb-6">
        <h2 className="font-semibold text-gray-700 mb-3">Colors</h2>

        {colors.map((color) => (
          <label
            key={color}
            className="flex items-center gap-2 text-sm text-gray-600 mb-2"
          >
            <input
              type="checkbox"
              checked={selectedColors.includes(color)}
              onChange={() => handleColor(color)}
            />
            {color}
          </label>
        ))}
      </div>

      {/* Brands */}
      <div>
        <h2 className="font-semibold text-gray-700 mb-3">Brands</h2>

        {brands.map((brand) => (
          <label
            key={brand}
            className="flex items-center gap-2 text-sm text-gray-600 mb-2"
          >
            <input
              type="checkbox"
              checked={selectedBrands.includes(brand)}
              onChange={() => handleBrand(brand)}
            />
            {brand}
          </label>
        ))}
      </div>
    </aside>
  );
}

export default CategorySidebar;
