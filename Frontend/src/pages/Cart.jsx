

import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    axios
      .get("https://ecommerce-website-87e8.vercel.app/get-cart", {
        withCredentials: true,
      })
      .then((response) => {
        console.log(response.data);
        setCartItems(response.data);
      })
      .catch((error) => {
        console.log("Cart Fetch Error:", error);
      });
  }, []);

  const removeFromCart = (productId) => {
    axios
      .delete(`https://ecommerce-website-87e8.vercel.app/remove-from-cart/${productId}`, {
        withCredentials: true,
      })
      .then((response) => {
        
        setCartItems(response.data.cart);
        console.log(response.data);
      })
      .catch((error) => {
        console.log("Remove Cart Error:", error);
      });
  };

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return (
    <>
      <TopBar />
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-6">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <h1 className="text-2xl font-semibold text-gray-700 mb-5">
            Shopping Cart
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* LEFT SIDE */}
            <div className="lg:col-span-2">
              {cartItems.length === 0 ? (
                <div className="bg-white p-10 text-center">
                  <h2 className="text-xl font-semibold text-gray-700">
                    Your cart is empty
                  </h2>

                  <Link
                    to="/"
                    className="inline-block bg-orange-500 text-white px-5 py-3 mt-5 hover:bg-orange-600 transition"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <div className="bg-white p-4 mb-3">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-medium text-gray-700">
                      Skyline Store
                    </span>
                  </div>

                  {/* Dynamic Cart Products */}
                  {cartItems.map((item, index) => (
                    <div
                      key={index}
                      className="relative flex gap-3 sm:gap-5 border-t border-gray-200 py-5"
                    >
                      <button
                        onClick={() => removeFromCart(item.product._id)}
                        className="absolute top-3 right-2 text-xl text-gray-400 hover:text-red-500"
                      >
                        ×
                      </button>

                      {/* Product Image */}
                      <img
                        src={`https://ecommerce-website-87e8.vercel.app/uploads/${item.product.image}`}
                        alt={item.product.name}
                        className="w-24 h-24 sm:w-28 sm:h-28 object-cover"
                      />

                      {/* Product Details */}
                      <div className="flex-1 pr-6">
                        <h2 className="text-sm sm:text-base text-gray-700 line-clamp-2">
                          {item.product.name}
                        </h2>

                        <p className="text-orange-500 font-semibold mt-3">
                          RS. {item.product.price}
                        </p>

                        {item.product.oldPrice && (
                          <p className="text-gray-400 text-sm line-through">
                            {item.product.oldPrice}
                          </p>
                        )}

                        {/* Quantity */}
                        <div className="flex items-center gap-3 mt-3">
                          <span className="text-gray-600">
                            Quantity: {item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT SIDE - ORDER SUMMARY */}
            <div className="bg-white h-fit p-5">
              <h2 className="text-lg font-semibold text-gray-700 mb-5">
                Order Summary
              </h2>

              <div className="flex justify-between text-sm text-gray-600 mb-4">
                <span>Subtotal ({totalItems} items)</span>
                <span>Rs. {subtotal}</span>
              </div>

              <div className="flex justify-between text-sm text-gray-600 mb-5">
                <span>Shipping Fee</span>
                <span>Rs. 0</span>
              </div>

              <div className="border-t border-gray-200 pt-4 flex justify-between">
                <span className="font-semibold text-gray-700">Total</span>

                <span className="text-xl text-orange-500 font-semibold">
                  Rs. {subtotal}
                </span>
              </div>

              <Link
                to="/checkout"
                className="block w-full bg-orange-500 text-white py-3 mt-6 text-center hover:bg-orange-600 transition"
              >
                PROCEED TO CHECKOUT
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Cart;
