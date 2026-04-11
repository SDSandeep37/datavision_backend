import express from "express";
import { handleUserQuery, test } from "../controllers/userQueryController.js";
const router = express.Router();

router.post("/", handleUserQuery);
router.get("/", test);

export default router;
