const express = require("express");
const router = express.Router();
const orchestrator = require("../agents/orchestrator");

router.post("/", async (req, res) => {
  const { task } = req.body;
  const io = req.app.get("io");

  const result = await orchestrator.run(task, io);

  res.json(result);
});

module.exports = router;