import express from "express";
import { createSignUp, createLogin } from "../controllers/signupForm.js";

const router = express.Router();

router.post("/create", createSignUp);
router.post("/login", createLogin);

export default router;
