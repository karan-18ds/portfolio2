import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// import app from "./Firebase";
// import app from "./Firebase";
// import { getAuth , createUserWithEmailAndPassword } from "firebase/auth";


import Pattern2 from "./Pattern2";

function Home() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome, ${form.username}!`);
    navigate("/museflow"); // Navigate after form submission
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-100 overflow-hidden">
      {/* Pattern Background */}
      <div className="absolute inset-0 z-0">
        <Pattern2 />
      </div>
      {/* Signup Form Section */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center w-full">
        <form
          onSubmit={handleSubmit}
          className="bg-white bg-opacity-90 rounded-xl shadow-xl p-8 w-full max-w-md mx-4 mt-8 md:mt-0"
        >
          <h2 className="text-2xl font-bold text-indigo-700 mb-6 text-center">Sign Up</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1" htmlFor="username">Username</label>
            <input
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1" htmlFor="email">Email</label>
            <input
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-1" htmlFor="password">Password</label>
            <input
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="new-password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded transition"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Home;
