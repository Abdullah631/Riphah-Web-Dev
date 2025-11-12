const express = require("express");
const Router = express.Router();
const logincontroller = require("../controllers/loginController");
const authmiddleware = require("../middleware/authmiddleware");
Router.post("/log", logincontroller.login);
Router.post("/reg", logincontroller.register);
Router.get("/", authmiddleware, logincontroller.get_id);
module.exports = Router;
