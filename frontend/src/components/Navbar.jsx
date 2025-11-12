import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [name, setname] = useState("");
  useEffect(() => {
    async function check_profile() {
      if (localStorage.getItem("token")) {
        const response = await axios.get(
          "https://productinventory-ekl5.onrender.com/login/",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        console.log(response.data.email);

        setname(response.data.email);
      }
    }
    check_profile();
  }, []);
  return (
    <div className="flex bg-blue-700 text-white p-3 text-xl font-bold">
      <div className="ml-10 mr-96">Campus Connect</div>
      <div className=" space-x-5 font-mono flex justify-end">
        <Link className=" active:scale-80" to="/home">
          ⌂ Home
        </Link>
        <Link className="active:scale-80" to="/dash">
          Dashboard
        </Link>
        <Link className=" active:scale-80" to="/create">
          Add
        </Link>
        <Link className=" active:scale-80" to="/update">
          Update
        </Link>
        <Link className=" active:scale-80" to="/delete">
          Delete
        </Link>
      </div>
      <div className="pl-48">{name}</div>
    </div>
  );
}

export default Navbar;
