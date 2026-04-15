// import { generateDashboard } from "../services/dashboardGenerator.js";
import { userQueryParser } from "../services/geminiAiService.js";
// import { generateInsights } from "../services/insightGenerator.js";
import { analyzeData } from "../utils/dataAnalyser.js";
import { getCSVSchema } from "../utils/getCSVSchema.js";
// import { loadCsvData } from "../utils/loadCsvData.js";

export async function handleUserQuery(req, res) {
  try {
    const { fileId, query } = req.body;

    if (!fileId || !query) {
      return res.status(400).json({
        success: false,
        message: "fileId and query are required",
      });
    }

    const filePath = `uploads/${fileId}`;

    //  Get CSV columns
    const columns = await getCSVSchema(filePath);

    // Send columns + query to AI
    const parsedOperations = await userQueryParser(query, columns);

    //  Analyze data
    const result = await analyzeData(filePath, parsedOperations);

    //commenting line 31 and 32 as insight is not in work
    // const data = await loadCsvData(filePath);
    // const sample = data.slice(0, 500);

    // const dashboard = await generateDashboard(columns, sample);

    // const insight = await generateInsights(columns, sample, query);
    // commented insight to save token of gemini api
    res.status(200).json({
      query,
      columns,
      parsedOperations,
      result,
      // insight: insight.insights,
      // dashboard: dashboard.dashboard,
    });
  } catch (error) {
    console.error("Query Processing Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to process user query",
      error: error.message,
    });
  }
}
