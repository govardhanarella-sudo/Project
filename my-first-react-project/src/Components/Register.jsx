import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm();

  const SubmitLogics = (data) => {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let userExists = users.find(user => user.email === data.email);

    if (userExists) {
      alert("User already registered!");
      return;
    }

    users.push(data);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");

    reset();

    navigate("/login");
  };

  return (

    <div className="register-container">

      <form className="register-form" onSubmit={handleSubmit(SubmitLogics)}>

        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          {...register("name", { required: true })}
        />

        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        <input
          type="tel"
          placeholder="Phone"
          {...register("phone", { required: true })}
        />

        <button type="submit">Register</button>

      </form>

    </div>
  );
}

export default Register;