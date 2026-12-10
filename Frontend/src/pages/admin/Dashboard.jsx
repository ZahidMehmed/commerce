
import { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOrders: 0,
  });

  useEffect(() => {
    axios.get("https://ecommerce-website-87e8.vercel.app/dashboard/stats")
      .then((response) => {
        setStats(response.data);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="min-h-screen w-full min-w-0">

      {/* Dashboard Heading */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-sm md:text-base text-slate-500 mt-2">
          Welcome to your Admin Panel
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">

        {/* Total Products */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm sm:text-base text-slate-500">
            Total Products
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-3">
            {stats.totalProducts}
          </h2>
        </div>

        {/* Total Orders */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm sm:text-base text-slate-500">
            Total Orders
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-3">
            {stats.totalOrders}
          </h2>
        </div>

        {/* Total Categories */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-sm sm:text-base text-slate-500">
            Total Categories
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-3">
            {stats.totalCategories}
          </h2>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;
