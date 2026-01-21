const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    tag: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
