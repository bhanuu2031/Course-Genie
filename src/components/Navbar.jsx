import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  const location = useLocation();

  // ✅ Helper for active link highlighting
  const linkClasses = (path) =>
    `px-4 py-2 rounded-full transition-all duration-300 ${
      location.pathname === path
        ? "bg-white/20 text-yellow-300 shadow-md"
        : "hover:bg-white/10 hover:text-yellow-300"
    }`;

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg sticky top-0 z-50 backdrop-blur-md">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* 🚀 Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold flex items-center space-x-2 hover:scale-105 transition-transform"
        >
          <span role="img" aria-label="rocket">✨</span>
          <span className="bg-gradient-to-r from-yellow-300 via-pink-400 to-red-500 bg-clip-text text-transparent">
            CourseGenie
          </span>
        </Link>

        {/* 🔗 Nav Links */}
        <div className="hidden md:flex space-x-4 font-medium">
          <Link to="/" className={linkClasses("/")}>Home</Link>
          <Link to="/about" className={linkClasses("/about")}>About</Link>
          <Link to="/features" className={linkClasses("/features")}>Features</Link>
          <Link to="/dashboard" className={linkClasses("/dashboard")}>Dashboard</Link>
          {/* Contact just scrolls to footer */}
          <a href="#contact" className="px-4 py-2 rounded-full hover:bg-white/10 hover:text-yellow-300 transition-all">
            Contact
          </a>
        </div>

        {/* 🔐 Auth Section */}
        <div className="flex items-center space-x-3">
          {user ? (
            <>
              <span className="font-semibold text-yellow-300 hidden sm:block">
                Hi, {user.username || user.name}
              </span>
              <button
                onClick={onLogout}
                className="px-5 py-2 rounded-full font-bold bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg hover:scale-105 transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-5 py-2 rounded-full font-bold bg-white/10 hover:bg-white/20 shadow-md transition-all"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-5 py-2 rounded-full font-bold bg-gradient-to-r from-yellow-400 to-pink-500 text-white shadow-lg hover:scale-105 transition-all"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
