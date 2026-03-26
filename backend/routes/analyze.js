const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const { parseFile } = require("../services/fileParser");

const { analyzeLogs } = require("../services/logAnalyzer");
const { calculateRisk } = require("../services/riskEngine");
const { generateInsights } = require("../services/insightEngine");

router.post("/", upload.single("file"), async (req, res) => {
  try {
    let content = req.body.content;
    const input_type = req.body.input_type;

    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    if (req.file) {
      content = await parseFile(req.file);
    }

    if (!content) {
      return res.status(400).json({ error: "No content provided" });
    }

    let findings = [];

    if (input_type === "log" || req.file) {
      findings = analyzeLogs(content);
    }

    const risk = calculateRisk(findings);
    const insights = generateInsights(findings, content);

    res.json({
      summary: "Analysis complete",
      findings,
      risk_score: risk.score,
      risk_level: risk.level,
      insights,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;