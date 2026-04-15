import { getCSVSchema } from "../utils/getCSVSchema.js";
import { loadCsvData } from "../utils/loadCsvData.js";
import { generateInsights } from "../services/insightGenerator.js";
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

export async function getAllData(req, res) {
  const { fileId } = req.params;
  if (!fileId) {
    return res.status(400).json({
      message: "File id required",
    });
  }
  try {
    const filepath = `uploads/${fileId}`;
    const columns = await getCSVSchema(filepath);
    const result = await loadCsvData(filepath);
    const data = result.slice(0, 500);
    const insight = await generateInsights(columns, data, "");
    return res.json({
      message: "Sucessfully get the uploaded data",
      columns,
      data,
      insight: insight.insights,
    });
  } catch (error) {
    return res.status(500).json({
      error: `Internal server error: ${error.message}`,
    });
  }
}
