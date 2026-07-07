const { mapCSVToCRM } = require("../services/aiService");
const fs = require("fs");
const csv = require("csv-parser");

exports.uploadCSV = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Please upload a CSV file.",
    });
  }

  const results = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => results.push(data))
    .on("end", async () => {
      try {
        if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);

        if (results.length === 0) {
          return res.status(400).json({
            success: false,
            message: "CSV file is empty.",
          });
        }

        const aiResponse = await mapCSVToCRM(results);

        const cleanedResponse = aiResponse
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

        let crmData = JSON.parse(cleanedResponse);

        const imported = crmData.length;
        const skipped = Math.max(results.length - imported, 0);

        return res.status(200).json({
          success: true,
          message: "CSV imported successfully.",
          totalRecords: results.length,
          imported,
          skipped,
          crmData,
        });
      } catch (err) {
        console.error(err);
        return res.status(500).json({
          success: false,
          message: err.message || "Internal Server Error",
        });
      }
    })
    .on("error", (err) => {
      return res.status(500).json({
        success: false,
        message: "Failed to parse CSV.",
      });
    });
};
