const express = require("express");
const router = express.Router();

const { chatWithSofia } = require("../controllers/chatController");

/* Chatbot Route */
router.post("/sofia", chatWithSofia);

module.exports = router;