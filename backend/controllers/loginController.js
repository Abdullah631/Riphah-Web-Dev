const asynchandler = require("express-async-handler");
const user = require("../models/user");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const login = asynchandler(async (req, res) => {
  const { username, password } = req.body;
  const userentry = await user.findOne({
    username: username,
    password: password,
  });
  //
  if (userentry) {
    const token = jwt.sign({ id: userentry._id }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });
    res.json({ message: "Success", token: token });
  } else {
    res.json({ message: "Login unsuccessful!!" });
  }
});
const register = asynchandler(async (req, res) => {
  const { username, password } = req.body;
  const userentry = await user.create({
    username: username,
    password: password,
  });
  if (userentry) {
    const token = jwt.sign({ id: userentry._id }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });
    res.json({ message: "Success", token: token });
  } else {
    res.json({ message: "signup unsuccessful!!" });
  }
});
const get_id = asynchandler(async (req, res) => {
  // const id = req.user;
  const userentry = await user.findById(req.user);
  //

  if (userentry) {
    res.json({ email: userentry.username.split("@")[0] });
  } else {
    res.json({ email: "Login/SignUp" });
  }
});
module.exports = {
  login: login,
  register: register,
  get_id: get_id,
};
