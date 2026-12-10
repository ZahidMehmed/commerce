import express from "express";

import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory
  
} from "../controllers/categoryControllers.js";

const router = express.Router();

router.post("/create", createCategory);
router.get("/", getCategories);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;
