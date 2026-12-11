import { useState, useEffect } from "react";
import axios from "axios";

function ProductModal({ onClose, getProducts, editProduct }) {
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

  useEffect(() => {
    axios
      .get("https://mycommerce-backend.vercel.app/categories/")
      .then((response) => {
        setCategories(response.data.Categories);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    if (editProduct) {
      setName(editProduct.name);
      setPrice(editProduct.price);
      setOldPrice(editProduct.oldPrice);
      setDiscount(editProduct.discount);
      setCategory(editProduct.category);
      setSubCategory(editProduct.subCategory);
      setBrand(editProduct.brand);
      setColor(editProduct.color);
      setReview(editProduct.review);
      setIsFlashSale(editProduct.isFlashSale);
    }
  }, [editProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();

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
    productData.append("isFlashSale", isFlashSale);

    let request;

    if (editProduct) {
      request = axios.put(
        `https://mycommerce-backend.vercel.app/products/update/${editProduct._id}`,
        productData,
      );
    } else {
      request = axios.post(
        "https://mycommerce-backend.vercel.app/products/create",
        productData,
      );
    }

    request
      .then((response) => {
        console.log(response.data);

        getProducts();
        onClose();
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  };

  return (
    <form onSubmit={handleSubmit} className="max-h-[70vh] overflow-y-auto">
      <div className="mb-5">
        <label className="block font-semibold mb-2">Product Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2">Price</label>
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2">Old Price</label>
        <input
          type="number"
          value={oldPrice}
          onChange={(e) => setOldPrice(e.target.value)}
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2">Discount</label>
        <input
          type="number"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2">Product Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border rounded-lg px-4 py-3"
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
        <label className="block font-semibold mb-2">Sub Category</label>
        <input
          type="text"
          value={subCategory}
          onChange={(e) => setSubCategory(e.target.value)}
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2">Brand</label>
        <input
          type="text"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2">Color</label>
        <input
          type="text"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      <div className="mb-5">
        <label className="block font-semibold mb-2">Review</label>
        <input
          type="number"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          className="w-full border rounded-lg px-4 py-3"
        />
      </div>

      <div className="mb-6 flex items-center gap-3">
        <input
          type="checkbox"
          checked={isFlashSale}
          onChange={(e) => setIsFlashSale(e.target.checked)}
        />
        <label className="font-semibold">Is Flash Sale Product?</label>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
      >
        {editProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}

export default ProductModal;
