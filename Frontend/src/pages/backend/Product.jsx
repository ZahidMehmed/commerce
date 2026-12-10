import { useState, useEffect } from "react";
import axios from "axios";
import "../../App.css";

function ProductsForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("");
  const [review, setReview] = useState("");
  const [isFlashSale, setIsFlashSale] = useState(false);

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  const getProducts = async () => {
    try {
      const response = await axios.get("https://ecommerce-website-87e8.vercel.app//get");

      console.log(response.data);
      setProducts(response.data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    axios
      .get("https://ecommerce-website-87e8.vercel.app/categories/")
      .then((response) => {
        setCategories(response.data.Categories);
        console.log(response.data.Categories);
      })
      .catch((error) => {
        console.log(error);
      });

    getProducts();
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = new FormData();

    productData.append("name", name);
    productData.append("price", price);
    productData.append("oldPrice", oldPrice);
    productData.append("discount", discount);
    productData.append("image", image);
    productData.append("category", category);
    productData.append("subCategory", subCategory);
    productData.append("brand", brand);
    productData.append("color", color);
    productData.append("review", review);
    productData.append("isFlashSale", isFlashSale);

    let request;

    if (editId) {
      request = axios.put(
        `https://ecommerce-website-87e8.vercel.app/products/update/${editId}`,
        productData,
      );
    } else {
      request = axios.post(
        "https://ecommerce-website-87e8.vercel.app/products/create",
        productData,
      );
    }

    request
      .then((response) => {
        console.log(response.data);

        setName("");
        setPrice("");
        setOldPrice("");
        setDiscount("");
        setImage("");
        setCategory("");
        setSubCategory("");
        setBrand("");
        setColor("");
        setReview("");
        setIsFlashSale(false);
        setEditId(null);

        e.target.reset();
        getProducts();
      })
      .catch((error) => {
        message: error.message;
      });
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

  const handleEdit = (item) => {
    setEditId(item._id);

    setName(item.name);
    setPrice(item.price);
    setOldPrice(item.oldPrice);
    setDiscount(item.discount);
    setCategory(item.category);
    setSubCategory(item.subCategory);
    setBrand(item.brand);
    setColor(item.color);
    setReview(item.review);
    setIsFlashSale(item.isFlashSale);

    setImage("");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Add Product</h1>

          <p className="text-slate-500 mt-2">Enter product details below</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Product Name
            </label>

            <input
              type="text"
              placeholder="Enter product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Price
            </label>

            <input
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Old Price
            </label>

            <input
              type="number"
              placeholder="Enter old price"
              value={oldPrice}
              onChange={(e) => setOldPrice(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Discount
            </label>

            <input
              type="number"
              placeholder="Enter discount"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Product Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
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

          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Review
            </label>

            <input
              type="number"
              placeholder="Enter review rating"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="mb-6 flex items-center gap-3">
            <input
              type="checkbox"
              checked={isFlashSale}
              onChange={(e) => setIsFlashSale(e.target.checked)}
            />

            <label className="text-slate-700 font-semibold">
              Is Flash Sale Product?
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
          >
            {editId ? "Update Product" : "Add Product"}
          </button>
        </form>
        <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-5">
          All Products ({products.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {products.map((item) => (
            <div
              key={item._id}
              className="mt-6 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
            >
              <div>
                <img
                  src={`https://ecommerce-website-87e8.vercel.app/uploads/${item.image}`}
                  alt={item.name}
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
  ⭐ {item.review} / 5
</p>

                  <div className="flex gap-2 items-center mt-1">
                    <span className="text-sm text-gray-400 line-through">
                      Rs. {item.oldPrice}
                    </span>

                    <span className="text-sm text-green-600 font-semibold">
                      {item.discount}% OFF
                    </span>



                    
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item._id)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductsForm;
