import express from "express";
import upload from "../middlewares/uploadMiddleware.js";
import { handleUserQuery } from "../contollers/userQueryController.js";
const router = express.Router();

router.post("/", handleUserQuery);

export default router;
