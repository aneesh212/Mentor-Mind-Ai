const generateRoadmap = require("../services/roadmapService");

const createRoadmap = async (req, res) => {
  const career =
    typeof req.body?.career === "string" ? req.body.career.trim() : "";

  if (!career || career.length > 120) {
    return res.status(400).json({
      message: "Enter a profession using no more than 120 characters.",
    });
  }

  try {
    const roadmap = await generateRoadmap(career);
    return res.json(roadmap);
  } catch (error) {
    console.error("Roadmap generation failed:", error.message);
    return res.status(502).json({
      message: "Could not generate the roadmap. Check the Groq API configuration and try again.",
    });
  }
};

module.exports = { createRoadmap };