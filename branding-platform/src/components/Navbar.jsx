import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <header className="bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 shadow-lg">
      <div className="container flex items-center justify-between py-4 px-6">
        
        {/* Logo & Title */}
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-3 text-white">
            <Logo />
            <div>
              <div className="font-bold text-lg">Brand Portal</div>
              <div className="text-sm opacity-80">Branding & Application Platform</div>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-6">
          {['Home', 'Assets', 'Apply', 'Dashboard', 'About', 'Contact'].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
              className="text-white font-medium hover:text-yellow-300 transition-colors duration-200"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* User / Login Buttons */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3 text-white">
              <div className="text-sm">
                {user.name} <span className="opacity-80">({user.role})</span>
              </div>
              <button
                className="px-3 py-1 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold shadow-md hover:scale-105 transition"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 text-white font-semibold shadow-md hover:scale-105 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-3 py-1 rounded-full bg-gradient-to-r from-green-400 to-teal-500 text-white font-semibold shadow-md hover:scale-105 transition"
              >
                Signup
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
