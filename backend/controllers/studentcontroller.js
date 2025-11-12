const asynchandler = require("express-async-handler");
const product = require("../models/event");
const user = require("../models/user");
const getall = asynchandler(async (req, res) => {
  const userentry = await product.find();
  if (userentry) {
    res.json({ message: "Products loaded Successful!!", products: userentry });
  } else {
    res.json({ message: "Loading unsuccessful!!" });
  }
});
const addproduct = asynchandler(async (req, res) => {
  const userr = await user.findById(req.user);
  const { name, price, description } = req.body;
  const userentry = await product.create({
    name: name,
    price: price,
    description: description,
    user: userr.username,
  });
  if (userentry) {
    res.json({ message: "Added Successful!!" });
  } else {
    res.json({ message: "Addition unsuccessful!!" });
  }
});
const updateproduct = asynchandler(async (req, res) => {
  const { name, price, description } = req.body;
  const Products = await product.findOne({ name: name });
  if (Products) {
    const pr = await Products.updateOne({
      price: price,
      description: description,
    });
    res.json({ message: "Successful!!" });
  } else {
    res.json({ message: "Update unsuccessful!!" });
  }
});
const getdash = asynchandler(async (req, res) => {
  const userrr = await user.findById(req.user);
  const Products = await product.find({ user: userrr.username });
  if (Products) {
    console.log(Products);

    res.json({ message: "Successful!!", products: Products });
  } else {
    res.json({ message: "Update unsuccessful!!" });
  }
});
const deleteproduct = asynchandler(async (req, res) => {
  const userr = await user.findById(req.user);

  const { name } = req.query;
  const Products = await product.findOne({ name: name });

  if (Products && Products.user == userr.username) {
    await Products.deleteOne({ name: name });
    res.json({ message: "Deleted Successful!!" });
  } else {
    res.json({ message: "Delete unsuccessful!!" });
  }
});
module.exports = {
  getall: getall,
  addproduct: addproduct,
  updateproduct: updateproduct,
  deleteproduct: deleteproduct,
  getdash: getdash,
};
