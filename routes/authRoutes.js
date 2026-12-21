// authRoutes.js
import express from "express";
import { login } from "../controllers/authContraller";

const router = express.Router();

// POST:login
router.post("/login, login");

export default router;
