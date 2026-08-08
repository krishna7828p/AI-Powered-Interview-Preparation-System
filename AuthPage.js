// src/pages/AuthPage.js
import React, { useState } from "react";
import { login, signup } from "../services/AuthService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await login(formData.email, formData.password);
      if (res && res.email) {
        localStorage.setItem("user", JSON.stringify(res));
        toast.success("Login successful!");
        navigate("/chat");
      } else {
        toast.error("Invalid email or password");
      }
    } catch (err) {
      toast.error("Login failed!");
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await signup(formData);
      toast.success("Signup successful! You can now login.");
      setActiveTab("login");
    } catch (err) {
      toast.error("Signup failed!");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-primary"
  style={{ backgroundColor: "#6c757d" }}  >
      <div className="bg-white p-4 rounded shadow" style={{ width: "350px" }}>
        <div className="d-flex mb-3">
          <button
            className={`btn w-50 ${activeTab === "login" ? "btn-dark" : "btn-light"}`}
            onClick={() => setActiveTab("login")}
          >
            Login
          </button>
          <button
            className={`btn w-50 ${activeTab === "signup" ? "btn-dark" : "btn-light"}`}
            onClick={() => setActiveTab("signup")}
          >
            Signup
          </button>
        </div>

        {activeTab === "login" ? (
          <form onSubmit={handleLogin}>
            <h4 className="mb-3">Login Form</h4>
            <input
              type="email"
              name="email"
              className="form-control mb-2"
              placeholder="Email Address"
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              className="form-control mb-3"
              placeholder="Password"
              onChange={handleChange}
            />
            <button className="btn btn-dark w-100">Login</button>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <h4 className="mb-3">Signup Form</h4>
            <input
              type="text"
              name="name"
              className="form-control mb-2"
              placeholder="Full Name"
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              className="form-control mb-2"
              placeholder="Email Address"
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              className="form-control mb-3"
              placeholder="Password"
              onChange={handleChange}
            />
            <button className="btn btn-dark w-100">Signup</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
