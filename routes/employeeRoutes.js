const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// CREATE
router.post("/add", async (req, res) => {
  const emp = new Employee(req.body);
  await emp.save();
  res.send(emp);
});

// READ
router.get("/", async (req, res) => {
  const data = await Employee.find();
  res.send(data);
});

// UPDATE
router.put("/update/:id", async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(req.params.id, req.body);
  res.send(updated);
});

// DELETE
router.delete("/delete/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;