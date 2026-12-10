import Order from "../models/Order.js";
import nodemailer from "nodemailer";

export const createOrder = (req, res) => {
  const { name, phone, email, city, address } = req.body;

  const cartItems = req.session.cart || [];

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  Order.create({
    name,
    phone,
    email,
    city,
    address,
    cartItems,
    totalAmount,
  })
    .then((savedOrder) => {
      // Empty session cart
      req.session.cart = [];

      // Create email transporter
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_PASS,
        },
      });

      // Email details
      const mailOptions = {
        from: process.env.GMAIL_USER,
        to: email,
        subject: "Your Order Has Been Placed Successfully!",
        text: `Hello ${name},

Thank you for shopping with us!

Your order has been placed successfully.

Order ID: ${savedOrder._id}
Total Amount: Rs. ${totalAmount}

Payment Method: Cash on Delivery

Thank you for choosing our store!`,
      };

      // Send confirmation email
      transporter
        .sendMail(mailOptions)
        .then((info) => {
          res.status(201).json({
            message: "Order saved and email sent successfully",
            order: savedOrder,
            emailInfo: info.response,
          });
        })
        .catch((error) => {
          res.status(201).json({
            message: "Order saved but email could not be sent",
            order: savedOrder,
            emailError: error.message,
          });
        });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Order could not be saved",
        error: error.message,
      });
    });
};

export const getAllOrders = (req, res) => {
  Order.find()
    .sort({ createdAt: -1 })
    .then((orders) => {
      res.status(200).json({
        message: "Orders fetched successfully",
        orders: orders,
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Orders could not be fetched",
        error: error.message,
      });
    });
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    const oldStatus = order.status;

    order.status = status;

    const updatedOrder = await order.save();

    // Send email only when status changes
    if (
      oldStatus !== status &&
      (status === "delivered" || status === "cancelled")
    ) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_PASS,
        },
      });

      const mailOptions = {
        from: process.env.GMAIL_USER,
        to: order.email,
        subject: `Your Order is ${status}`,
        text: `Hello ${order.name},

Your order status has been updated.

Order ID: ${order._id}
Order Status: ${status}

Thank you for shopping with us!`,
      };

      await transporter.sendMail(mailOptions);
    }

    res.status(200).json({
      message: "Order status updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
