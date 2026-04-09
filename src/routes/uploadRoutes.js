import express from "express";
import { uploadCsvContoller } from "../contollers/uploadControllers.js";
import upload from "../middlewares/uploadMiddleware.js";
const router = express.Router();

router.post("/", upload.single("file"), uploadCsvContoller);

export default router;
