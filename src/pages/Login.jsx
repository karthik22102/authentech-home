import React, { useState } from "react";
import { redirect } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Hardcoded credentials
    const validEmail = "user@harsh@gmail.com";
    const validPassword = "password123";

    if (email === validEmail && password === validPassword) {
      alert("✅ Login successful");
      setError("");

      window.location.href = "https://authentechdash.netlify.app/";
      redirect("https://authentechdash.netlify.app/");
      // You can redirect or show a success message here
    } else {
      alert("❌ Invalid credentials");
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 font-inter">
      <div
        className="
          flex flex-col justify-center items-center gap-12
          h-[80vh] w-[30vw]
          border-4 border-black rounded-[5rem]
          shadow-[0_5px_0_black] bg-white
          max-w-[420px] px-8 py-10
        "
      >
        <div className="w-full">
          <h1 className="text-3xl font-bold text-gray-900 text-center">
            Welcome Back!
          </h1>
          <p className="text-gray-600 text-center mt-2">
            Login to your account
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center justify-center gap-6 w-full"
        >
          <input
            type="text"
            required
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email"
            className="
              w-[20vw] max-w-[320px]
              text-lg px-4 py-3
              border-4 border-black rounded-[3rem]
              shadow-[0_5px_0_black]
              placeholder:text-gray-700
              focus:outline-none
              hover:bg-gray-100
            "
          />

          <input
            type="password"
            required
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-label="Password"
            className="
              w-[20vw] max-w-[320px]
              text-lg px-4 py-3
              border-4 border-black rounded-[3rem]
              shadow-[0_5px_0_black]
              placeholder:text-gray-700
              focus:outline-none
              hover:bg-gray-100
            "
          />

          <div className="flex justify-center">
            <a href="#" className="text-black hover:underline text-base">
              Forgot Password?
            </a>
          </div>

          {error && (
            <p className="text-red-600 font-medium text-sm text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="
              w-full max-w-[320px]
              px-4 py-3
              text-lg font-medium
              bg-blue-600 text-white
              rounded-xl
              shadow-md
              hover:bg-blue-700
              transition
            "
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
