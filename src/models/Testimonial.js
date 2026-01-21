const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    quote: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, trim: true },
    company: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Testimonial", testimonialSchema);
