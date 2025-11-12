import axios from "axios";
import React, { useState } from "react";
import Navbar from "../components/Navbar";

function Update() {
  const [name, setname] = useState("");
  const [price, setprice] = useState("");
  const [description, setdescription] = useState("");
  const [result, setresult] = useState("");
  async function submithandler(e) {
    e.preventDefault();
    const response = await axios.put(
      "https://productinventory-ekl5.onrender.com/product",
      {
        name: name,
        price: price,
        description: description,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    setresult(response.data.message);
    alert("Product Updated Successfully !" + result);
  }
  return (
    <div>
      <Navbar />
      <div className="flex justify-center">
        <form
          className="flex flex-col justify-center rounded-2xl bg-teal-50 items-center space-y-4 mt-10 border w-120 p-8 "
          onSubmit={(e) => {
            submithandler(e);
          }}
        >
          <h1 className="font-bold text-2xl text-teal-800">Update Product</h1>
          <h2 className="font-semibold text-xl">
            Enter name and then updated details of your product
          </h2>
          <div className="flex flex-col  p-2 w-100">
            <label htmlFor="">Name:</label>
            <input
              className="h-10 pl-3"
              type="text"
              onChange={(e) => {
                setname(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-col  p-2 w-100">
            <label htmlFor="">Price:</label>
            <input
              className="h-10 pl-3"
              type="text"
              onChange={(e) => {
                setprice(e.target.value);
              }}
            />
          </div>
          <div className="flex flex-col  p-2 w-100">
            <label htmlFor="">Description:</label>
            <input
              className="h-10 pl-3"
              type="text"
              onChange={(e) => {
                setdescription(e.target.value);
              }}
            />
          </div>
          <button className="text-2xl font-semibold text-white bg-teal-900 w-90 text-center p-2 rounded-xl hover:bg-white hover:text-teal-900 active:scale-90 hover:border hover:border-teal-900">
            Update
          </button>
        </form>
      </div>
    </div>
  );
}

export default Update;
