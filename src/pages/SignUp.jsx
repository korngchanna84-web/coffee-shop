import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignUp = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find((u) => u.email === email);

    if (userExists) {
      alert("User already exists!");
      return;
    }

    const newUser = { email, password };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        
        <h2 className="text-3xl font-bold text-center mb-6">
          Create Account ☕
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
            placeholder="Create password"
            className="w-full mt-1 px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-800"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        
        <button
          onClick={handleSignUp}
          className="w-full py-3 bg-amber-800 text-white rounded-xl font-bold hover:bg-amber-900 transition"
        >
          Sign Up
        </button>

        
        <p className="text-sm text-center mt-4 text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="text-amber-800 font-bold">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}