const express = require("express");
const Stat = require("../models/Stat");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const items = await Stat.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const item = await Stat.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Stat not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stat" });
  }
});

router.post("/", async (req, res) => {
  try {
    const item = await Stat.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Failed to create stat" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const item = await Stat.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!item) {
      return res.status(404).json({ error: "Stat not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: "Failed to update stat" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const item = await Stat.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Stat not found" });
    }
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete stat" });
  }
});

module.exports = router;
