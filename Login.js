import { useState } from "react";
import { login, signup } from "./services/AuthService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../src/Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [valid, setValid] = useState({
    email: { isError: false, errorMessage: "" },
    password: { isError: false, errorMessage: "" }
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });

    // Clear validation when user types
    if (valid.email.isError || valid.password.isError) {
      setValid({
        email: { isError: false, errorMessage: "" },
        password: { isError: false, errorMessage: "" }
      });
    }
  };

 
  const validation = () => {
    let isValid = true;
    const temp = { ...valid };

    const regex = /^[A-Za-z0-9._%+-]+@gmail\.com$/;
    if (!regex.test(user.email)) {
      temp.email.isError = true;
      temp.email.errorMessage = "Email must end with @gmail.com";
      toast.error(temp.email.errorMessage);
      isValid = false;
    }

    if (user.password.length < 5 || user.password.length > 15) {
      temp.password.isError = true;
      temp.password.errorMessage = "Password length must be between 5 and 15";
      toast.error(temp.password.errorMessage);
      isValid = false;
    }

    setValid(temp);
    return isValid;
  };

 
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validation()) return; // Stop if invalid

    try {
      const res = await login(user.email, user.password);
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

    if (!validation()) return; // Stop if invalid

    try {
      await signup(user);
      toast.success("Signup successful! You can now login.");
      setActiveTab("login");
    } catch (err) {
      toast.error("Signup failed!");
    }
  };

  return (
    <div className="login-box">
      <h1>Topic-Mind</h1>
      <h5>Focuses on topic-based learning</h5>

      <div className="top">
        <button
          className="login"
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>
        <button
          className="signup"
          onClick={() => setActiveTab("signup")}
        >
          Signup
        </button>
      </div>

      {activeTab === "login" ? (
        <form onSubmit={handleLogin}>
          <div className="user-box">
            <input
              type="text"
              name="email"
              value={user.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
            />
          </div>
          <div className="user-box">
            <input
              type="password"
              name="password"
              value={user.password}
              onChange={handleChange}
              placeholder="Password"
              required
            />
          </div>
          <button
            type="submit"
            style={{
              marginLeft: "150px",
              backgroundColor: "#007bff",
              color: "white",
              padding: "10px 20px",
              borderRadius: "5px",
              border: "none"
            }}
          >
            SUBMIT
          </button>
        </form>
      ) : (
        <form onSubmit={handleSignup}>
          <div className="user-box">
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              placeholder="Name"
              required
            />
          </div>
          <div className="user-box">
            <input
              type="text"
              name="email"
              value={user.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
            />
          </div>
          <div className="user-box">
            <input
              type="password"
              name="password"
              value={user.password}
              onChange={handleChange}
              placeholder="Password"
              required
            />
          </div>
          <button
            type="submit"
            style={{
              marginLeft: "150px",
              backgroundColor: "#007bff",
              color: "white",
              padding: "10px 20px",
              borderRadius: "5px",
              border: "none"
            }}
          >
            SUBMIT
          </button>
        </form>
      )}
    </div>
  );
}
