const mongoose = require("mongoose");

const eventSchema = mongoose.Schema({
  name: String,
  date: Date,
  description: String,
  venue: String,
  price: Number,
  createdby: String,
});

module.exports = mongoose.model("event", eventSchema);
