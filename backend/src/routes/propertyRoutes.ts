import express from "express";
import { getProperties, seedProperties } from "../controllers/propertyController.js";

import type { Router } from "express";
const router: Router = express.Router();

router.get("/", getProperties);
router.post("/seed", seedProperties);

export default router;
