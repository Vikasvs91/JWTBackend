import express from "express";
import { createGeneralMessage, getGeneralMessages } from "../controllers/contactGeneral.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public route (anyone can send message)
router.post("/", createGeneralMessage);

// Admin only (view messages)
router.get("/", authMiddleware, getGeneralMessages);

export default router;
