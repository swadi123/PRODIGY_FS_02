const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://Swaditha:swaditha123@cluster0.erzovhy.mongodb.net/employees")
.then(() => console.log("MongoDB Connected"));

const routes = require("./routes/employeeRoutes");
app.use("/employees", routes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});