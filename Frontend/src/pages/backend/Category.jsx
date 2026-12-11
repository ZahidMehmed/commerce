import { useState, useEffect } from "react";
import axios from "axios";
import "../../App.css";

function Category() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [categories, setCategories] = useState([]);

  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("https://mycommerce-backend.vercel.app/categories/create", {
        name: name,
        description: description,
      })
      .then((response) => {
        console.log(response.data);

        setName("");
        setDescription("");

        getCategories();
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  };

  const getCategories = async () => {
    try {
      const response = await axios.get(
        "https://mycommerce-backend.vercel.app/categories/",
      );

      console.log(response.data);

      setCategories(response.data.Categories);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const deleteCategory = async (id) => {
    try {
      const response = await axios.delete(
        `https://mycommerce-backend.vercel.app/categories/${id}`,
      );

      console.log(response.data);

      getCategories();
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const handleEdit = (category) => {
    setEditId(category._id);
    setName(category.name);
    setDescription(category.description);
  };

  const updateCategory = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `https://mycommerce-backend.vercel.app/categories/${editId}`,
        {
          name: name,
          description: description,
        },
      );

      console.log(response.data);

      setName("");
      setDescription("");
      setEditId(null);

      getCategories();
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Category Form</h1>

          <p className="text-slate-500 mt-2">
            Add your category name and description below
          </p>
        </div>

        <form onSubmit={editId ? updateCategory : handleSubmit}>
          <div className="mb-5">
            <label className="block text-slate-700 font-semibold mb-2">
              Category Name
            </label>

            <input
              type="text"
              placeholder="Enter category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          <div className="mb-6">
            <label className="block text-slate-700 font-semibold mb-2">
              Category Description
            </label>

            <textarea
              placeholder="Write category description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            {editId ? "Update Category" : "Add Category"}
          </button>
        </form>

        <div className="mt-8">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Saved Categories
          </h2>

          {categories.map((category) => (
            <div
              key={category._id}
              className="border border-slate-200 rounded-lg p-4 mb-3"
            >
              <h3 className="font-bold text-slate-800">{category.name}</h3>

              <p className="text-slate-600 mt-2">{category.description}</p>

              <button
                onClick={() => handleEdit(category)}
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg mt-3 mr-2 hover:bg-yellow-600"
              >
                Edit
              </button>

              <button
                onClick={() => deleteCategory(category._id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg mt-3 hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-400 text-sm mt-6">
          Category Management
        </p>
      </div>
    </div>
  );
}

export default Category;
