const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  userId: String,
  category: String,
  description: String,
  priority: String,
  status: {
    type: String,
    default: "Pending"
  }
});

module.exports = mongoose.model("Complaint", complaintSchema);