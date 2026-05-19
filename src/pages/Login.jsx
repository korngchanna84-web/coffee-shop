import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid email or password!");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    alert("Login successful!");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        
        <h2 className="text-3xl font-bold text-center mb-6">
          Welcome Back ☕
        </h2>

        
        <div className="mb-4">
          <label className="text-sm font-semibold">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mt-1 px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-800"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

       
        <div className="mb-6">
          <label className="text-sm font-semibold">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full mt-1 px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-800"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

 
        <button
          onClick={handleLogin}
          className="w-full py-3 bg-amber-800 text-white rounded-xl font-bold hover:bg-amber-900 transition"
        >
          Login
        </button>

        
        <p className="text-sm text-center mt-4 text-gray-500">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-amber-800 font-bold">
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}