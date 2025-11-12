const { default: mongoose } = require("mongoose");
const moongoose = require("mongoose");
require("dotenv").config();
const connection = async () => {
  try {
    const con = await mongoose.connect(process.env.MONGO);
    console.log("DB CONNECTED!!!");
  } catch (error) {
    console.log("DB FAILED!!");
  }
};
module.exports = connection;
