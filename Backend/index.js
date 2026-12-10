import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";

import connectDB from "./db/dbConnoect.js";

import orderRoutes from "./routes/orderRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/products.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import signUpRoutes from "./routes/SignUpRoutes.js";

const app = express();
const isProduction = process.env.NODE_ENV === "production";
const dbUrl = process.env.MONGO_URI || process.env.DATABASE_URL;

// Favicon request ko bina DB/Session load kiye handle karein
app.get("/favicon.ico", (req, res) => res.status(204).end());

// CORS Configuration (Apne asli frontend URLs yahan rakhein)
app.use(
  cors({
    origin: [
      "https://vercel.app",
      "http://localhost:3000",
      "http://localhost:5173",
    ],
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Vercel proxy trust (Production cookies ke liye zaroori)
if (isProduction) {
  app.set("trust proxy", 1);
}

// Session Configuration
app.use(
  session({
    name: "ecommerce.sid",
    secret: process.env.SESSION_SECRET || "fallback_secret_key",
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
      mongoUrl: dbUrl,
      collectionName: "sessions",
      ttl: 60 * 60,
    }),

    cookie: {
      maxAge: 1000 * 60 * 60,
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
    },
  }),
);

// Database Connection Middleware
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database connection failed",
      error: error.message,
    });
  }
});

// Add to Cart
app.post("/add-to-cart", (req, res) => {
  const { product, quantity } = req.body;

  if (!product || !product._id) {
    return res.status(400).json({
      message: "Product is required",
    });
  }

  if (!req.session.cart) {
    req.session.cart = [];
  }

  const existingProduct = req.session.cart.find(
    (item) => item.product._id.toString() === product._id.toString(),
  );

  if (existingProduct) {
    existingProduct.quantity += quantity;
  } else {
    req.session.cart.push({
      product,
      quantity,
    });
  }

  res.status(200).json({
    message: "Product added to cart",
    cart: req.session.cart,
  });
});

// Remove From Cart
app.delete("/remove-from-cart/:productId", (req, res) => {
  const { productId } = req.params;

  req.session.cart = (req.session.cart || []).filter(
    (item) => item.product._id.toString() !== productId,
  );

  res.status(200).json({
    message: "Product removed from cart",
    cart: req.session.cart,
  });
});

// Get Cart
app.get("/get-cart", (req, res) => {
  res.json(req.session.cart || []);
});

// Static Uploads
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/categories", categoryRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/signUp", signUpRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Ecommerce Backend is running");
});

// Local Server Start
const PORT = process.env.PORT || 5000;
if (!isProduction) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error("Server start nahi ho saka:", err.message);
    });
}

export default app;
