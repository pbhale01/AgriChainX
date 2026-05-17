require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const farmerRoutes = require("./routes/farmerRoutes");

const app = express();


// Connect MongoDB

connectDB();


// Middleware

app.use(cors());

app.use(express.json());


// Test Route

app.get("/", (req, res) => {

  res.send("AgriChainX Backend Running");

});


// Routes

app.use("/api/auth", authRoutes);

app.use("/api", dashboardRoutes);

app.use("/api/farmers", farmerRoutes);


// Server

const PORT = 5000;

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});