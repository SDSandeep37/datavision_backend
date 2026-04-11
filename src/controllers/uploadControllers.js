export function uploadCsvController(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      fileId: req.file.filename,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "File upload failed",
      error: error.message,
    });
  }
}

// export function uploadCsvContoller(request, response) {
//   try {
//     if (!request.file) {
//       return response.status(400).json({
//         message: "No file uploaded, please upload one",
//       });
//     }
//     response.json({
//       message: "File uploaded sucessfully",
//       fileId: request.file.filename,
//       filePath: request.file.path,
//     });
//   } catch (error) {
//     response.status(500).json({
//       error: error.message,
//     });
//   }
// }
