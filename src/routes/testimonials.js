const express = require("express");
const Testimonial = require("../models/Testimonial");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const items = await Testimonial.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch testimonials" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const item = await Testimonial.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Testimonial not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch testimonial" });
  }
});

router.post("/", async (req, res) => {
  try {
    const item = await Testimonial.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Failed to create testimonial" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const item = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!item) {
      return res.status(404).json({ error: "Testimonial not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: "Failed to update testimonial" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const item = await Testimonial.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Testimonial not found" });
    }
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete testimonial" });
  }
});

module.exports = router;
