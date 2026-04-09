export function uploadCsvContoller(request, response) {
  try {
    if (!request.file) {
      return response.status(400).json({
        message: "No file uploaded, please upload one",
      });
    }
    response.json({
      message: "File uploaded sucessfully",
      fileId: request.file.filename,
      filePath: request.file.path,
    });
  } catch (error) {
    response.status(500).json({
      error: error.message,
    });
  }
}
