const express = require("express");
const router = express.Router();

const { marketAnalysis } = require("../controllers/marketController");

router.post("/", marketAnalysis);

module.exports = router;