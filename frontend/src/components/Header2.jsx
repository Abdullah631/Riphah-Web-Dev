import React from "react";
import { LogoIcon, SunIcon } from "./Icons";
import { useEffect, useState } from "react";
import axios from "axios";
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
export const Header = () => (
  <header className="bg-white border-b border-gray-200">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center space-x-8">
          <a href="/#" className="flex items-center space-x-2">
            <LogoIcon />
            <span className="font-bold text-xl text-gray-800">
              Campus Connect
            </span>
          </a>
        </div>
        <div className="flex items-center space-x-4">
            <button aria-label="Toggle theme" className="p-2 rounded-full hover:bg-gray-100">Logout</button>
            <div>{name}</div>
      </div>
      </div>
    </div>
  </header>
);