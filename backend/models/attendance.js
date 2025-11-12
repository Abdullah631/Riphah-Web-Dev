const mongoose = require("mongoose");

const attendanceSchema = mongoose.Schema({
  studentname: String,
  date: Date.now,
});

module.exports = mongoose.model("attendance", attendanceSchema);
