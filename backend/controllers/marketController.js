const getMarketTrends = require("../services/marketService");

const marketAnalysis = async (req, res) => {

  try {

    const { career } = req.body;

    if (!career) {
      return res.status(400).json({
        message: "Career is required"
      });
    }

    const analysis = await getMarketTrends(career);

    // Convert AI string to JSON
    let parsedData;

    try {
      parsedData = JSON.parse(analysis);
    } catch (error) {
      return res.status(500).json({
        message: "AI returned invalid JSON",
        raw: analysis
      });
    }

    res.json(parsedData);

  } catch (error) {

    res.status(500).json({
      message: "Market analysis failed",
      error: error.message
    });

  }

};

module.exports = { marketAnalysis };