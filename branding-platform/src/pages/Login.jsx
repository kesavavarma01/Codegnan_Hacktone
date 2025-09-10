import React from 'react';
import auth from "../assets/laptop.png"
export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex max-w-4xl w-full">
        
        {/* Left Side Image */}
        <div className="w-1/2">
          <img src={auth} alt="Brand" className="h-full w-full object-cover" />
        </div>

        {/* Right Side Form */}
        <div className="w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Welcome Back!</h2>
          <form>
            <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <input type="password" placeholder="Password" className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <button className="w-full bg-purple-600 text-white p-3 rounded-lg font-semibold hover:bg-purple-700 transition">Login</button>
          </form>
          <p className="mt-4 text-sm text-gray-500">Don't have an account? <a href="/signup" className="text-purple-600">Sign Up</a></p>
        </div>
      </div>
    </div>
  );
}