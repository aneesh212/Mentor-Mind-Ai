const express = require("express");
const router = express.Router();

const { getCareerRecommendation } = require("../controllers/recommendController");

router.post("/", getCareerRecommendation);

module.exports = router;