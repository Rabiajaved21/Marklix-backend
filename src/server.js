const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDb = require("./config/db");
const healthRouter = require("./routes/health");
const servicesRouter = require("./routes/services");
const testimonialsRouter = require("./routes/testimonials");
const projectsRouter = require("./routes/projects");
const teamRouter = require("./routes/team");
const statsRouter = require("./routes/stats");
const contactsRouter = require("./routes/contacts");
const usersRouter = require("./routes/users");
const authRouter = require("./routes/auth");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const frontendUrl = process.env.FRONTEND_URL || "*";

app.use(
  cors({
    origin: frontendUrl === "*" ? true : frontendUrl,
    credentials: true
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "marklix-backend" });
});

app.use("/api/health", healthRouter);
app.use("/api/services", servicesRouter);
app.use("/api/testimonials", testimonialsRouter);
app.use("/api/projects", projectsRouter);
app.use("/api/team", teamRouter);
app.use("/api/stats", statsRouter);
app.use("/api/contacts", contactsRouter);
app.use("/api/users", usersRouter);
app.use("/api/auth", authRouter);

connectDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });
