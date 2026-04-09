import multer from "multer";
import path from "path";
import fs from "fs";

// Ensure uploads folder exists
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// multer
const storage = multer.diskStorage({
  destination: function (request, file, cb) {
    cb(null, "uploads/"); //here cb means callback
    //No error occurred → cb(null, value) and if An error occurred → cb(error)
  },
  filename: function (request, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

function fileFilter(request, file, cb) {
  const allowedTypes = /csv|pdf/;
  const extensionName = allowedTypes.test(
    path.extname(file.originalname).toLowerCase(),
  );
  const mimetype = allowedTypes.test(file.mimetype);
  if (extensionName && mimetype) {
    // Accept file
    cb(null, true);
  } else {
    cb(new Error("Only .csv and .pdf allowed"));
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 mb limit
});

export default upload;
