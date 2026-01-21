const express = require("express");
const ContactMessage = require("../models/ContactMessage");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const items = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch contact messages" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const item = await ContactMessage.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Contact message not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch contact message" });
  }
});

router.post("/", async (req, res) => {
  try {
    const item = await ContactMessage.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: "Failed to create contact message" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const item = await ContactMessage.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!item) {
      return res.status(404).json({ error: "Contact message not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: "Failed to update contact message" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const item = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Contact message not found" });
    }
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete contact message" });
  }
});

module.exports = router;
