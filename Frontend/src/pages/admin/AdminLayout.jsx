
import { NavLink, Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">

      {/* Sidebar */}
      <div className="w-full md:w-64 md:min-h-screen bg-slate-900 text-white p-4 md:p-5">

        <h1 className="text-xl md:text-2xl font-bold mb-5 md:mb-10">
          Admin Panel
        </h1>

        <div className="flex flex-row md:flex-col gap-2 md:gap-3 overflow-x-auto">

          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `px-3 md:px-4 py-2 md:py-3 rounded-lg transition whitespace-nowrap text-sm md:text-base ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) =>
              `px-3 md:px-4 py-2 md:py-3 rounded-lg transition whitespace-nowrap text-sm md:text-base ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/admin/categories"
            className={({ isActive }) =>
              `px-3 md:px-4 py-2 md:py-3 rounded-lg transition whitespace-nowrap text-sm md:text-base ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            Categories
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `px-3 md:px-4 py-2 md:py-3 rounded-lg transition whitespace-nowrap text-sm md:text-base ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            Orders
          </NavLink>

        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-4 md:p-8">
        <Outlet />
      </div>

    </div>
  );
}

export default AdminLayout;
