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

// 1. CORS Setup (Bilkul aap ke purane project jaisa clean)
app.use(
  cors({
    origin: ["http://localhost:5173", "https://commerce-psi-neon.vercel.app"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

// 2. Favicon aur Home Route (DB middleware se pehle taake 500 error na aaye)
app.get(["/favicon.ico", "/favicon.png"], (req, res) => res.status(204).end());

app.get("/", (req, res) => {
  res.send("Ecommerce Backend is running successfully!");
});

// 3. Database Connection Middleware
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

// 4. Safe Session Configuration (Crash-proof)
if (isProduction) {
  app.set("trust proxy", 1);
}

const sessionOptions = {
  name: "ecommerce.sid",
  secret: process.env.SESSION_SECRET || "fallback_secret_key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60,
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  },
};

if (dbUrl) {
  sessionOptions.store = MongoStore.create({
    mongoUrl: dbUrl,
    collectionName: "sessions",
    ttl: 60 * 60,
  });
}

app.use(session(sessionOptions));

// 5. Cart Routes
app.post("/add-to-cart", (req, res) => {
  const { product, quantity } = req.body;
  if (!product || !product._id) {
    return res.status(400).json({ message: "Product is required" });
  }
  if (!req.session.cart) req.session.cart = [];

  const existingProduct = req.session.cart.find(
    (item) => item.product._id.toString() === product._id.toString(),
  );

  if (existingProduct) {
    existingProduct.quantity += quantity;
  } else {
    req.session.cart.push({ product, quantity });
  }

  res.status(200).json({
    message: "Product added to cart",
    cart: req.session.cart,
  });
});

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

app.get("/get-cart", (req, res) => {
  res.json(req.session.cart || []);
});

// 6. API Routes
app.use("/categories", categoryRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/signUp", signUpRoutes);

// 7. Local Server Start
if (!isProduction) {
  const PORT = process.env.PORT || 5000;
  connectDB()
    .then(() => {
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => console.error("DB Error:", err.message));
}

export default app;
