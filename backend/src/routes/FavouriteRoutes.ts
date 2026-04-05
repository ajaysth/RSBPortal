import express from "express";
import {
  addFavourite,
  removeFavourite,
  getFavourites,
} from "../controllers/favouriteController.js";
import { protect } from "../middleware/auth.js";

import type { Router } from "express";
const router: Router = express.Router();
router.use(protect); // Protect all favourite routes

router.post("/", addFavourite); // Add
router.get("/", getFavourites); // List
router.delete("/:id", removeFavourite); // Remove

export default router;
