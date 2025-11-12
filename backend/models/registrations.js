const mongoose = require("mongoose");

const registrationSchema = mongoose.Schema({
  name: String,
  date: Date,
  description: String,
  venue: String,
  price: Number,
  user: String,
});

module.exports = mongoose.model("Registration", registrationSchema);
