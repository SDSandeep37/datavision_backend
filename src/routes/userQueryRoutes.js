import express from "express";
import { handleUserQuery } from "../controllers/userQueryController.js";
const router = express.Router();

router.post("/", handleUserQuery);

export default router;
