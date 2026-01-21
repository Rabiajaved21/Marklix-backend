const express = require("express");
const Service = require("../models/Service");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const items = await Service.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch services" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const item = await Service.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Service not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch service" });
  }
});

router.post("/", async (req, res) => {
  try {
    const item = await Service.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Failed to create service" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const item = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!item) {
      return res.status(404).json({ error: "Service not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: "Failed to update service" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const item = await Service.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Service not found" });
    }
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete service" });
  }
});

module.exports = router;
