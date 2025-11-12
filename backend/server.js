const express = require("express");
const axios = require("axios");
const lgrouter = require("./routes/router");
const productrouter = require("./routes/productrouter");
const adminroute = require("./routes/adminrouter");
const clubadminroute = require("./routes/clubadminrouter");
const facultyroute = require("./routes/facultyrouter");
const studentroute = require("./routes/studentrouter");
const db = require("./config/db");
const cors = require("cors");
require("dotenv").config();
const app = express();
db();
app.use(express.json());
app.use(cors());
app.use("/login", lgrouter);
app.use("/product", productrouter);
app.use("/admin",adminroute);
app.use("/clubadmin",clubadminroute);
app.use("/faculty",facultyroute);
app.use("/student",studentroute);

app.listen(process.env.PORT);
console.log("server connected");



