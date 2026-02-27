require("dotenv").config();
const User = require("./models/User");
const Complaint = require("./models/Complaint");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
// REGISTER
app.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  const newUser = new User({
    name,
    email,
    password,
    role: role.toLowerCase().trim()   // 🔥 ensures correct role
  });

  await newUser.save();
  res.send("User registered");
});
// LOGIN
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (user) {
    res.json({
      message: "Login success",
      role: user.role,
      userId: user._id
    });
  } else {
    res.status(401).send("Invalid credentials");
  }
});
// ADD COMPLAINT
app.post("/complaint", async (req, res) => {
  const complaint = new Complaint(req.body);
  await complaint.save();
  res.send("Complaint submitted");
});
// VIEW MY COMPLAINTS (student)
app.get("/my-complaints/:userId", async (req, res) => {
  const complaints = await Complaint.find({ userId: req.params.userId });
  res.json(complaints);
});
// ADMIN VIEW ALL
app.get("/all-complaints", async (req, res) => {
  const complaints = await Complaint.find();
  res.json(complaints);
});
// UPDATE STATUS
app.put("/update-status/:id", async (req, res) => {
  await Complaint.findByIdAndUpdate(req.params.id, {
    status: req.body.status
  });
  res.send("Status updated");
});
mongoose.connect(process.env.MONGO_URI);

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.listen(5000, () => console.log("Server running on port 5000"));