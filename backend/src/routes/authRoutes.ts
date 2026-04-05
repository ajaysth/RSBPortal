import express from "express";
import { register, login } from "../controllers/authController.js";

import type { Router } from "express";

const router: Router = express.Router();
router.post("/register", register);
router.post("/login", login);

export default router;
