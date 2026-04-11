import express from "express";
import { uploadCsvController } from "../controllers/uploadControllers.js";
import upload from "../middlewares/uploadMiddleware.js";
const router = express.Router();

router.post("/", upload.single("file"), uploadCsvController);

export default router;
