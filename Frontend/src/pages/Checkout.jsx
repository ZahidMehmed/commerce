
import { useState, useEffect } from "react";
import axios from "axios";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import TopBar from "../components/TopBar";

function Checkout() {
  const [cartItems, setCartItems] = useState([]);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    address: "",
  });

  const [isAddressSaved, setIsAddressSaved] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Get cart data from session
  useEffect(() => {
    axios
      .get("https://ecommerce-website-87e8.vercel.app/get-cart", {
        withCredentials: true,
      })
      .then((res) => {
        setCartItems(res.data);
      });
  }, []);

  // Calculate total price
  const subtotal = cartItems.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);

  // Calculate total quantity
  const totalItems = cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  // Save address
  const handleAddressSubmit = () => {
    setIsAddressSaved(true);
  };

  // Place order
  const handlePlaceOrder = () => {
    axios
      .post("https://ecommerce-website-87e8.vercel.app/orders/create", address, {
        withCredentials: true,
      })
      .then((res) => {
        console.log(res.data);

        setOrderPlaced(true);
        setCartItems([]);
      });
  };

  return (
    <>
      <TopBar />
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-6">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">

          <h1 className="text-2xl font-semibold text-gray-700 mb-5">
            Checkout
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

            {/* LEFT SIDE */}
            <div className="lg:col-span-2 space-y-4">

              {/* Delivery Address */}
              <div className="bg-white p-5">

                <div className="flex justify-between items-center mb-5">
                  <h2 className="text-lg font-semibold text-gray-700">
                    Delivery Address
                  </h2>

                  {isAddressSaved && (
                    <button
                      onClick={() => setIsAddressSaved(false)}
                      className="text-orange-500 text-sm"
                    >
                      EDIT
                    </button>
                  )}
                </div>

                {isAddressSaved ? (

                  <div className="border border-gray-200 p-4">
                    <h3 className="font-semibold text-gray-800">
                      {address.name}
                    </h3>

                    <p className="text-sm text-gray-600 mt-2">
                      City: {address.city}
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      Phone: {address.phone}
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      Email: {address.email}
                    </p>

                    <p className="text-sm text-gray-600 mt-3">
                      Address: {address.address}
                    </p>
                  </div>

                ) : (

                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                      {/* Full Name */}
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">
                          Full Name
                        </label>

                        <input
                          type="text"
                          placeholder="Enter your full name"
                          value={address.name}
                          onChange={(e) =>
                            setAddress({
                              ...address,
                              name: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 px-3 py-3 outline-none focus:border-orange-500"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          placeholder="Enter your phone number"
                          value={address.phone}
                          onChange={(e) =>
                            setAddress({
                              ...address,
                              phone: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 px-3 py-3 outline-none focus:border-orange-500"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">
                          Email
                        </label>

                        <input
                          type="email"
                          placeholder="Enter your email"
                          value={address.email}
                          onChange={(e) =>
                            setAddress({
                              ...address,
                              email: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 px-3 py-3 outline-none focus:border-orange-500"
                        />
                      </div>

                      {/* City */}
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">
                          City
                        </label>

                        <input
                          type="text"
                          placeholder="Enter your city"
                          value={address.city}
                          onChange={(e) =>
                            setAddress({
                              ...address,
                              city: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 px-3 py-3 outline-none focus:border-orange-500"
                        />
                      </div>

                      {/* Complete Address */}
                      <div className="sm:col-span-2">
                        <label className="block text-sm text-gray-600 mb-2">
                          Complete Address
                        </label>

                        <textarea
                          rows="3"
                          placeholder="Enter your complete address"
                          value={address.address}
                          onChange={(e) =>
                            setAddress({
                              ...address,
                              address: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 px-3 py-3 outline-none focus:border-orange-500 resize-none"
                        ></textarea>
                      </div>

                    </div>

                    <button
                      onClick={handleAddressSubmit}
                      className="bg-orange-500 text-white px-6 py-3 mt-5 hover:bg-orange-600"
                    >
                      SUBMIT
                    </button>
                  </>

                )}
              </div>

              {/* Products */}
              <div className="bg-white p-5 max-h-72 overflow-y-auto">

                <h2 className="text-lg font-semibold text-gray-700 mb-5">
                  Products
                </h2>

                {cartItems.map((item) => (
                  <div
                    key={item.product._id}
                    className="flex gap-4 border-b border-gray-200 pb-4 mb-4"
                  >
                    <img
                      src={`https://ecommerce-website-87e8.vercel.app//${item.product.image}`}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover"
                    />

                    <div className="flex-1">
                      <h3 className="text-sm sm:text-base text-gray-700">
                        {item.product.name}
                      </h3>

                      <p className="text-gray-500 text-sm mt-1">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="text-orange-500 font-semibold">
                      Rs. {item.product.price * item.quantity}
                    </p>
                  </div>
                ))}

              </div>

             
              
            </div>

            {/* RIGHT SIDE */}
            <div className="bg-white p-5 h-fit">

              <h2 className="text-lg font-semibold text-gray-700 mb-5">
                Order Summary
              </h2>

              <div className="flex justify-between text-sm text-gray-600 mb-4">
                <span>Subtotal ({totalItems} items)</span>
                <span>Rs. {subtotal}</span>
              </div>

              <div className="flex justify-between text-sm text-gray-600 mb-4">
                <span>Shipping Fee</span>
                <span>Rs. 0</span>
              </div>

              <div className="border-t border-gray-200 pt-4 flex justify-between">
                <span className="font-semibold text-gray-700">
                  Total
                </span>

                <span className="text-xl text-orange-500 font-semibold">
                  Rs. {subtotal}
                </span>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="w-full bg-orange-500 text-white py-3 mt-6 hover:bg-orange-600"
              >
                PLACE ORDER
              </button>

              {/* Success Modal */}
              {orderPlaced && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                  <div className="bg-white p-8 rounded-lg text-center w-full max-w-md">

                    <h2 className="text-2xl font-bold text-green-600 mb-3">
                      Order Placed Successfully!
                    </h2>

                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-3xl text-green-600">
                        ✓
                      </span>
                    </div>

                    <p className="text-gray-600">
                      Thank you for your order. Your order has been placed
                      successfully.
                    </p>

                    <button
                      onClick={() => {
                        setOrderPlaced(false);
                        window.location.href = "/";
                      }}
                      className="w-full bg-orange-500 text-white py-3 mt-6 hover:bg-orange-600"
                    >
                      CONTINUE SHOPPING
                    </button>

                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Checkout;
