import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    email: String,
    city: String,
    address: String,

    cartItems: [
      {
        product: mongoose.Schema.Types.Mixed,
        quantity: Number,
      },
    ],

    totalAmount: Number,

    status: {
      type: String,
      default: "pending",
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;