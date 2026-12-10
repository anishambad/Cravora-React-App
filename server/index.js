const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const { connectDb } = require("./connection");
const routes = require("./routes");

const app = express();
const port = 5000;

app.use(
  cors({
    origin: ["http://localhost:5173", process.env.CLIENT_URL],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());

app.use(async (req, res, next) => {
  try {
    await connectDb();
    next();
  } catch (error) {
    console.log("DB error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
});

app.use("/api", routes);

app.listen(port, () => console.log("Listening on port " + port));

module.exports = app;