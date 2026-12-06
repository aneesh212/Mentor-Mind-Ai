const recommendCareer = require("../services/recommendService");

const getCareerRecommendation = async (req, res) => {

  try {

    const data = req.body;

    const result = await recommendCareer(data);

    let parsed;

    try {
      parsed = JSON.parse(result);
    } catch {
      return res.status(500).json({
        message: "Invalid AI response",
        raw: result
      });
    }

    res.json(parsed);

  } catch (error) {

    res.status(500).json({
      message: "Recommendation failed",
      error: error.message
    });

  }

};

module.exports = { getCareerRecommendation };