import express from "express";
import {
  CreateProduct,
  GetProducts,
  deleteProduct,
  UpdateProduct,
} from "../controllers/productControllers.js";
import upload from "../middleware/upload.js";


const router = express.Router();

router.post("/create", upload.single("image"), CreateProduct);
router.get("/get", GetProducts);
router.delete("/delete/:id", deleteProduct);
router.put("/update/:id", upload.single("image"), UpdateProduct);
export default router;
