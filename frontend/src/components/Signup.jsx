import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Header } from "./Header2";
function Signup() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [confirmpassword, setconfirmpassword] = useState("");
  const navigate = useNavigate();
  async function submithandler(e) {
    e.preventDefault();
    if (password == confirmpassword) {
      const response = await axios.post(
        "https://productinventory-ekl5.onrender.com/login/reg",
        {
          username: username,
          password: password,
        }
      );
      if (response.data.message == "Success") {
        localStorage.setItem("token", response.data.token);
        navigate("/home");
      }
    }
  }
  return (
    <div> <Header/>
    
    <div className="flex flex-col space-y-3 justify-center items-center ">
      <img
        src="https://thumbs.dreamstime.com/b/login-icon-isolated-white-account-icon-user-icon-login-icon-isolated-white-account-icon-user-icon-black=-login-pictogram-335792095.jpg"
        alt="Login-image"
        className="h-40 w-40"
      />
      <h1 className="text-3xl text-blue-600 font-bold">Create Account</h1>
      <h2 className="text-2xl text-black">Join us today and get started</h2>
      <form
        className="space-y-5 mt-6"
        action=""
        onSubmit={(e) => {
          submithandler(e);
        }}
      >
        <div className="flex flex-col h-15 w-90 space-y-1">
          <label htmlFor="">Username:</label>
          <input
            type="text"
            className="p-1 text-black"
            placeholder="--------@-mail.com"
            onChange={(e) => {
              setusername(e.target.value);
            }}
          />
        </div>
        <div className="flex flex-col h-15 w-90 space-y-1">
          <label htmlFor="">Password:</label>
          <input
            type="password"
            className="p-1 text-black"
            placeholder="Enter your Password"
            onChange={(e) => {
              setpassword(e.target.value);
            }}
          />
        </div>
        <div className="flex flex-col h-15 w-90 space-y-1">
          <label htmlFor="">Confirm Password:</label>
          <input
            type="password"
            className="p-1 text-black"
            placeholder="Re-Enter your Password"
            onChange={(e) => {
              setconfirmpassword(e.target.value);
            }}
          />
        </div>
        <button className="text-2xl font-semibold border border-blue-600 text-blue-600 bg-white w-90 text-center p-2 rounded-xl hover:bg-blue-600 hover:text-white active:scale-90 hover:border hover:border-teal-900">
          SignUp
        </button>
      </form>
      <h2>
        Already have an account?
        <Link to="/login" className="text-amber-800 ml-2">
          Login
        </Link>
      </h2>
      {/* <div>Result:{result}</div> */}
    </div></div>
  );
}

export default Signup;
