import dotenv from "dotenv";
dotenv.config();

import express from "express";
import session from "express-session";
import MongoStore from "connect-mongo";
import connectDB from "./db/dbConnoect.js";

import orderRoutes from "./routes/orderRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/products.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import signUpRoutes from "./routes/SignUpRoutes.js";

const app = express();

// Fix 1: Vercel environment ko sahi tareeqay se detect karna
const isProduction =
  process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
const dbUrl = process.env.MONGO_URI || process.env.DATABASE_URL;

// Fix 2: Bulletproof CORS & Preflight (OPTIONS) Setup
const allowedOrigins = [
  "http://localhost:5173",
  "https://commerce-psi-neon.vercel.app",
];

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization",
  );

  // Preflight request ko DB/Session se pehle hi 200 OK return karein
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

// 3. Favicon aur Health Check Route
app.get(["/favicon.ico", "/favicon.png"], (req, res) => res.status(204).end());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Ecommerce Backend is running successfully!",
  });
});

// 4. Database Connection Middleware
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database Connection Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Database connection failed",
      error: error.message,
    });
  }
});

// 5. Crash-Proof Session Configuration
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
  try {
    sessionOptions.store = MongoStore.create({
      mongoUrl: dbUrl,
      collectionName: "sessions",
      ttl: 60 * 60,
    });
  } catch (error) {
    console.error("MongoStore Init Error:", error.message);
  }
}

app.use(session(sessionOptions));

// 6. Cart Routes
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

// 7. API Routes
app.use("/categories", categoryRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/signUp", signUpRoutes);

// 8. Global Error Handler (Taake kisi route crash par bhi CORS headers na tootein)
app.use((err, req, res, next) => {
  console.error("Unhandled Route Error:", err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// 9. Sirf Local Machine par server listen kare (Vercel par nahi)
if (!isProduction) {
  const PORT = process.env.PORT || 5000;
  connectDB()
    .then(() => {
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => console.error("DB Error:", err.message));
}

export default app;
