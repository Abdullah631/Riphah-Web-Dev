import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Header } from "./Header2";
function Login() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const navigate = useNavigate();
  async function submithandler(e) {
    e.preventDefault();
    const response = await axios.post(
      "https://productinventory-ekl5.onrender.com/login/log",
      {
        username: username,
        password: password,
      }
    );

    if (response.data.message === "Success") {
      localStorage.setItem("token", response.data.token);
      navigate("/home");
    }
  }
  return (
    <div><Header/>
    <div className="flex flex-col space-y-3 justify-center items-center ">
      <img
        src="https://thumbs.dreamstime.com/b/login-icon-isolated-white-account-icon-user-icon-login-icon-isolated-white-account-icon-user-icon-black-login-pictogram-335792095.jpg"
        alt="Login-image"
        className="h-40 w-40"
      />
      <h1 className="text-3xl text-blue-600 font-bold">Welcome Back</h1>
      <h2 className="text-2xl text-black">
        Sign in to your account to continue
      </h2>
      <form
        action=""
        onSubmit={(e) => {
          submithandler(e);
        }}
        className="space-y-5 mt-6"
      >
        <div className="flex flex-col h-15 w-90 space-y-1">
          <label htmlFor="" className="text-xl">
            Email:
          </label>
          <input
            className="p-1 text-black"
            placeholder="---------@-mail.com"
            type="email"
            onChange={(e) => {
              setusername(e.target.value);
            }}
          />
        </div>
        <div className="flex flex-col h-15 w-90 space-y-1">
          <label htmlFor="" className="text-xl">
            Password:
          </label>
          <input
            className="p-1 text-black"
            placeholder="Enter your Password"
            type="password"
            onChange={(e) => {
              setpassword(e.target.value);
            }}
          />
        </div>
        <button className="text-2xl font-semibold border border-blue-600 text-blue-600 bg-white w-90 text-center p-2 rounded-xl hover:bg-blue-600 hover:text-white active:scale-90 hover:border hover:border-teal-900">
          Login
        </button>
      </form>
      <h2 className="text-center w-90 p-2 rounded-xl">OR</h2>
      <h2>
        Don't have your account?
        <Link to="/signup" className="text-amber-800 ml-2">
          Signup
        </Link>
      </h2>
      {/* <div>Result:{result}</div> */}
    </div></div>
  );
}

export default Login;
