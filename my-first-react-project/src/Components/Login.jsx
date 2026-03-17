import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm();

  const loginLogics = (loginData) => {

    // Get users from localStorage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    let userFound = users.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    if (userFound) {

      // Save logged user
      localStorage.setItem("loggedUser", JSON.stringify(userFound));

      // Notify Header to update immediately
      window.dispatchEvent(new Event("loginSuccess"));

      alert("Login successful!");

      reset();

      navigate("/home");

    } else {

      alert("Invalid email or password");

    }

  };

  return (

    <div className="login-container">

      <form
        className="login-form"
        onSubmit={handleSubmit(loginLogics)}
      >

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />

        <button type="submit">
          Login
        </button>

      </form>

    </div>

  );
}

export default Login;