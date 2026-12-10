
import { useState, useEffect } from "react";
import axios from "axios";
import { FaEye } from "react-icons/fa";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [viewOrder, setViewOrder] = useState(null);

  // Get All Orders
  const getOrders = async () => {
    try {
      const response = await axios.get(
        "https://ecommerce-website-87e8.vercel.app/orders/"
      );

      setOrders(response.data.orders);
    } catch (error) {
      console.log("Error:", error);
    }
  };
// Update Order Status
const updateStatus = async (id, status) => {
  try {
    const response = await axios.put(
      `https://ecommerce-website-87e8.vercel.app/orders/${id}/status`,
      { status }
    );

    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order._id === id ? response.data.order : order
      )
    );

  } catch (error) {
    console.log("Status Update Error:", error);
  }
};
  // Fetch Orders on Page Load
  useEffect(() => {
    getOrders();
  }, []);

  return (
    <div className="w-full min-w-0">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Orders
        </h1>

        <p className="text-sm md:text-base text-slate-500 mt-2">
          Manage your customer orders
        </p>
      </div>

      {/* Total Orders */}
      <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm mb-6">
        <p className="text-slate-500">Total Orders</p>

        <h2 className="text-2xl sm:text-3xl font-bold mt-2">
          {orders.length}
        </h2>
      </div>

      {/* Orders List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">

        {orders.map((order) => (
          <div
            key={order._id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 border-b"
          >

            {/* Customer Details */}
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-800 wrap-break-word">
                {order.name}
              </h3>

              <p className="text-sm text-slate-500 break-all">
                {order.email}
              </p>

              <p className="text-sm text-slate-500 mt-1">
                {order.phone}
              </p>

              <p className="text-xs text-slate-400">
                {order.city}
              </p>
            </div>

            {/* Order Amount and Date */}
            <div className="flex justify-between sm:block sm:ml-auto sm:mr-6">
              <p className="font-semibold text-slate-800">
                Rs. {order.totalAmount}
              </p>

              <p className="text-sm text-slate-500 mt-1">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>



{/* Order Status */}
<div className="min-w-32">
  <label className="text-sm text-slate-500 block mb-1">
    Status
  </label>

  <select
    value={order.status || "pending"}
    onChange={(e) =>
      updateStatus(order._id, e.target.value)
    }
    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:border-blue-500 cursor-pointer"
  >
    <option value="pending">Pending</option>
    <option value="processing">Processing</option>
    <option value="shipped">Shipped</option>
    <option value="delivered">Delivered</option>
    <option value="cancelled">Cancelled</option>
  </select>
</div>





            {/* View Button */}
            <button
              onClick={() => setViewOrder(order)}
              className="text-blue-600 hover:text-blue-800 w-fit"
              title="View Order Details"
            >
              <FaEye size={19} />
            </button>

          </div>
        ))}

        {orders.length === 0 && (
          <p className="text-center text-slate-500 p-8">
            No orders found.
          </p>
        )}
      </div>

      {/* View Order Details Modal */}
      {viewOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4">

          <div className="bg-white w-full max-w-2xl rounded-xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto">

            {/* Modal Header */}
            <div className="flex justify-between items-center gap-3 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                  Order Details
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Complete order information
                </p>
              </div>

              <button
                onClick={() => setViewOrder(null)}
                className="text-2xl text-gray-500 hover:text-black"
              >
                &times;
              </button>
            </div>

            {/* Order Information */}
            <div className="bg-slate-50 rounded-xl p-3 sm:p-4 mb-6">
              <h3 className="font-bold text-lg mb-3">
                Order Information
              </h3>

              <p className="text-sm mb-2 break-all">
                <strong>Order ID:</strong> {viewOrder._id}
              </p>

              <p className="text-sm">
                <strong>Order Date:</strong>{" "}
                {new Date(viewOrder.createdAt).toLocaleString()}
              </p>
            </div>

            {/* Customer Information */}
            <div className="border rounded-xl p-3 sm:p-4 mb-6">
              <h3 className="font-bold text-lg mb-3">
                Customer Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <p className="wrap-break-word">
                  <strong>Name:</strong> {viewOrder.name}
                </p>

                <p className="break-all">
                  <strong>Email:</strong> {viewOrder.email}
                </p>

                <p>
                  <strong>Phone:</strong> {viewOrder.phone}
                </p>

                <p>
                  <strong>City:</strong> {viewOrder.city}
                </p>

                <p className="sm:col-span-2 wrap-break-word">
                  <strong>Address:</strong> {viewOrder.address}
                </p>
              </div>
            </div>

            {/* Purchased Products */}
            <div className="mb-6">
              <h3 className="font-bold text-lg mb-4">
                Ordered Products
              </h3>

              {viewOrder.cartItems.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 border-b py-4"
                >

                  {/* Product Image */}
                  <img
                    src={`https://ecommerce-website-87e8.vercel.app/uploads/${item.product.image}`}
                    alt={item.product.name}
                    className="w-14 h-14 sm:w-20 sm:h-20 object-cover rounded-lg shrink-0"
                  />

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-slate-800 wrap-break-word">
                      {item.product.name}
                    </h4>

                    <p className="text-sm text-slate-500 mt-1">
                      Unit Price: Rs. {item.product.price}
                    </p>

                    <p className="text-sm text-slate-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  {/* Item Subtotal */}
                  <div className="font-semibold text-slate-800 text-right w-full sm:w-auto">
                    Rs. {item.product.price * item.quantity}
                  </div>

                </div>
              ))}
            </div>

            {/* Payment Summary */}
            <div className="bg-slate-50 rounded-xl p-3 sm:p-4">
              <h3 className="font-bold text-lg mb-4">
                Payment Summary
              </h3>

              <div className="flex justify-between gap-3 mb-3 text-sm">
                <span>Subtotal</span>

                <span>
                  Rs. {viewOrder.cartItems.reduce(
                    (total, item) =>
                      total + item.product.price * item.quantity,
                    0
                  )}
                </span>
              </div>

              <div className="flex justify-between gap-3 mb-3 text-sm">
                <span>Shipping Charges</span>
                <span>Rs. 0</span>
              </div>

              <div className="border-t pt-3 flex justify-between items-center gap-3">
                <span className="font-bold text-base sm:text-lg">
                  Total Amount
                </span>

                <span className="font-bold text-lg sm:text-xl text-blue-600">
                  Rs. {viewOrder.totalAmount}
                </span>
              </div>

              <div className="mt-4 text-sm">
                <strong>Payment Method:</strong> Cash on Delivery
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setViewOrder(null)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg mt-6"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminOrders;
