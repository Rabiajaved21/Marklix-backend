const express = require("express");
const TeamMember = require("../models/TeamMember");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const items = await TeamMember.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch team members" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const item = await TeamMember.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Team member not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch team member" });
  }
});

router.post("/", async (req, res) => {
  try {
    const item = await TeamMember.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Failed to create team member" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const item = await TeamMember.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!item) {
      return res.status(404).json({ error: "Team member not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: "Failed to update team member" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const item = await TeamMember.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Team member not found" });
    }
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete team member" });
  }
});

module.exports = router;
