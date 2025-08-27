import React, { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import "./App.css";

export default function App() {
  const { register, handleSubmit, reset } = useForm();
  const [token, setToken] = useState(null);
  const [users, setUsers] = useState([]);
  const [view, setView] = useState("login"); // toggle between login/register

  const onRegister = async (data) => {
    try {
      const res = await axios.post("http://localhost:8080/register", data);
      alert("User Registered: " + res.data.username);
      reset();
      setView("login"); // after register, switch to login
    } catch (err) {
      alert("Registration failed");
    }
  };

  const onLogin = async (data) => {
    try {
      const res = await axios.post("http://localhost:8080/login", data);
      setToken(res.data);
      alert("Login successful!");
      reset();
    } catch (err) {
      alert("Login failed");
    }
  };

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:8080/data", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch {
      alert("Unauthorized or Token expired");
    }
  };

  return (
    <div className="container">
      {!token ? (
        <>
          {/* Toggle Buttons */}
          <div className="tab-buttons">
            <button
              className={view === "login" ? "active" : ""}
              onClick={() => setView("login")}
            >
              Login
            </button>
            <button
              className={view === "register" ? "active" : ""}
              onClick={() => setView("register")}
            >
              Register
            </button>
          </div>

          {/* Conditionally Render Forms */}
          {view === "login" && (
            <>
              <h2>Login</h2>
              <form onSubmit={handleSubmit(onLogin)}>
                <input {...register("username")} placeholder="Username" required />
                <input {...register("password")} type="password" placeholder="Password" required />
                <button type="submit">Login</button>
              </form>
            </>
          )}

          {view === "register" && (
            <>
              <h2>Register</h2>
              <form onSubmit={handleSubmit(onRegister)}>
                <input {...register("username")} placeholder="Username" required />
                <input {...register("password")} type="password" placeholder="Password" required />
                <button type="submit">Register</button>
              </form>
            </>
          )}
        </>
      ) : (
        <>
          <h3>Welcome! 🎉</h3>
          <button onClick={fetchData}>Fetch Users</button>
          <button className="logout" onClick={() => setToken(null)}>
            Logout
          </button>

          {users.length > 0 && (
            <div className="user-list">
              <h3>User List</h3>
              <ul>
                {users.map((u, i) => (
                  <li key={i}>{u.username}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
