const express = require("express");
const router = express.Router();

const { createRoadmap } = require("../controllers/roadmapController");

router.post("/", createRoadmap);

module.exports = router;