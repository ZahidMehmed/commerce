
import { useState, useEffect } from "react";
import axios from "axios";

function CategoryModal({ onClose, getCategories, editCategory }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editCategory) {
      setName(editCategory.name);
      setDescription(editCategory.description);
    }
  }, [editCategory]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const categoryData = {
      name: name,
      description: description,
    };

    let request;

    if (editCategory) {
      request = axios.put(
        `https://ecommerce-website-87e8.vercel.app/categories/${editCategory._id}`,
        categoryData
      );
    } else {
      request = axios.post(
        "https://ecommerce-website-87e8.vercel.app/categories/create",
        categoryData
      );
    }

    request
      .then((response) => {
        console.log(response.data);
        getCategories();
        onClose();
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <div>
        <label className="block font-medium mb-2">
          Category Name
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter category name"
          className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
          required
        />
      </div>

      <div>
        <label className="block font-medium mb-2">
          Description
        </label>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter category description"
          rows="4"
          className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
      >
        {editCategory ? "Update Category" : "Add Category"}
      </button>

    </form>
  );
}

export default CategoryModal;
