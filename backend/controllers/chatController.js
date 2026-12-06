const askSofia = require("../services/groqService");

const chatWithSofia = async (req, res) => {

  try {

    const { message } = req.body;

    const reply = await askSofia(message);

    res.json({ reply });

  } catch (error) {

    res.status(500).json({
      message: "AI response failed",
      error: error.message
    });

  }

};

module.exports = { chatWithSofia };