require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const connectDB = require("./config/dbConn");
const corsOptions = require("./config/corsOptions");

const app = express();
const PORT = process.env.PORT || 3500;

connectDB();

app.use(cors(corsOptions));
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "Notes API is running" }));
app.use("/notes", require("./routes/noteRoutes"));

app.all("*", (req, res) => res.status(404).json({ message: "404 Not Found" }));

// error handler (catches CORS errors, bad IDs, etc.)
app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.name === "CastError" ? 400 : 500;
  res.status(status).json({ message: err.message });
});

// Start listening only after MongoDB connects
mongoose.connection.once("open", () => {
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
