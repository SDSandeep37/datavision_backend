import express from "express";
import {
  getAllData,
  uploadCsvController,
} from "../controllers/uploadControllers.js";
import upload from "../middlewares/uploadMiddleware.js";
const router = express.Router();

router.post("/", upload.single("file"), uploadCsvController);
router.get("/data/:fileId", getAllData);

export default router;
