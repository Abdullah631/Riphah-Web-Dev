import React from "react";
import { Link } from "react-router-dom";
import { Header } from "../components/Header";

function Welcome() {
  return (
    <div><Header/>
    <div className="flex flex-col justify-center items-center mt-40 space-y-4">
      
      <h1 className="font-bold text-3xl text-blue-600">Welcome</h1>
      <h2 className="text-2xl">Choose an option to get started</h2>
      <Link
        to="/login"
        className="text-2xl font-semibold border border-blue-600 text-blue-600
         bg-white w-90 text-center p-2 rounded-xl hover:bg-blue-600 hover:text-white active:scale-90 hover:border hover:border-teal-900"
      >
        Login
      </Link>
      <Link
        to="/signup"
        className="text-xl w-90 border border-amber-800 text-amber-800 text-center p-2 rounded-xl hover:bg-amber-800 hover:text-white active:scale-90"
      >
        SignUp
      </Link>
    </div></div>
  );
}

export default Welcome;
