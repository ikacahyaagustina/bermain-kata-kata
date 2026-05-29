// src/components/Navbar/Navbar.jsx

import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  Menu,
  X,
  Search,
  Bell,
  User,
  BookOpen,
  Moon,
  Sun,
} from "lucide-react";

import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);

    document.body.classList.toggle("dark-mode");
  };

  return (
    <>
      <nav className="navbar">

        {/* LEFT */}
        <div className="navbar-left">

          <button
            className="menu-button"
            onClick={toggleMenu}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

        {/* CENTER */}
        <div className="navbar-center">

          <Link to="/" className="logo">
            Bermain Kata - Kata
          </Link>

        </div>

        {/* RIGHT */}
        <div className="navbar-right">

          {/* NOTIFICATION */}
          <Link 
            to="/notifications" 
            className="icon-button notification-button"
            style={{ position: "relative" }}
          >
            <Bell size={20} />
            <span className="notification-badge">
              3
            </span>
          </Link>

          {/* PROFILE */}
          <Link
            to="/profile"
            className="profile-button"
          >
            <User size={20} />
          </Link>

        </div>
      </nav>

      {/* MOBILE SIDEBAR */}
      <div
        className={`mobile-sidebar ${
          menuOpen ? "show-sidebar" : ""
        }`}
      >

        <div className="sidebar-header">

          <BookOpen size={24} />

          <h2>Menu Karya</h2>

        </div>

        <NavLink
          to="/"
          className="sidebar-link"
          onClick={toggleMenu}
        >
          Beranda
        </NavLink>

        <NavLink
          to="/puisi"
          className="sidebar-link"
          onClick={toggleMenu}
        >
          Puisi
        </NavLink>

        <NavLink
          to="/cerpen"
          className="sidebar-link"
          onClick={toggleMenu}
        >
          Cerita Pendek
        </NavLink>

        <NavLink
          to="/biografi"
          className="sidebar-link"
          onClick={toggleMenu}
        >
          Biografi Penyair
        </NavLink>

        <NavLink
          to="/bookmark"
          className="sidebar-link"
          onClick={toggleMenu}
        >
          Bookmark
        </NavLink>

      </div>

      {/* OVERLAY */}
      {menuOpen && (
        <div
          className="overlay"
          onClick={toggleMenu}
        ></div>
      )}
    </>
  );
}