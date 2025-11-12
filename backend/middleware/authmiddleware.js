const jwt = require("jsonwebtoken");
require("dotenv").config();
const authmiddleware = (req, res, next) => {
  const header = req.headers["authorization"];
  if (header) {
    const token = header.split(" ")[1];
    if (token) {
      const decoded = jwt.verify(token, process.env.SECRET_KEY);
      if (decoded) {
        req.user = decoded.id;
        next();
      } else {
        res.json({ message: "Not Authorized!!" });
      }
    } else {
      res.json({ message: "Login Token not found!! Try login in again" });
    }
  } else {
    res.json({ message: "no user found " });
  }
};
module.exports = authmiddleware;
