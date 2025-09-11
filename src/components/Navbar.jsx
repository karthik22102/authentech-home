import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="shadow-md z-50 navbar-container">
      <div className="mx-auto flex justify-between items-center p-6 px-12">
        {/* Logo and brand */}
        <Link className="flex items-center gap-4" to="/">
          <div className="h-16 w-16 relative">
            <img
              src="/assets/authetech logo.jpg"
              alt="AuthenTech Logo"
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>
          <h1 className="font-gilroy-bold text-2xl">AuthenTech</h1>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-14">
          {["Home", "About", "Features", "Contact", "Login"].map((text) => (
            <li key={text}>
              <Link
                to={`/${
                  text.toLowerCase() === "home" ? "" : text.toLowerCase()
                }`}
                className="font-gilroy-bold text-gray-800 nav-items px-6 py-2 text-xl rounded-full hover:bg-gray-800 hover:text-white transition-colors duration-200"
              >
                {text}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-6 bg-black transition-transform duration-300 ${
                isMenuOpen ? "transform rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`block h-0.5 w-6 bg-black transition-opacity duration-300 ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            ></span>
            <span
              className={`block h-0.5 w-6 bg-black transition-transform duration-300 ${
                isMenuOpen ? "transform -rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
        </div>
      </div>
      {/* Mobile Navigation */}
      <div
        className={`fixed top-0 left-0 w-full h-full bg-white z-40 transform transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="flex justify-between items-center p-6 border-b">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 relative">
              <img
                src="/assets/authetech logo.jpg"
                alt="AuthenTech Logo"
                className="absolute inset-0 w-full h-full object-contain"
              />
            </div>
            <h1 className="font-gilroy-bold text-xl">AuthenTech</h1>
          </div>
          <button
            onClick={toggleMenu}
            className="text-2xl"
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>
        <ul className="flex flex-col p-6 gap-4">
          {["Home", "About", "Features", "Contact", "Login"].map((text) => (
            <li key={text}>
              <Link
                to={`/${
                  text.toLowerCase() === "home" ? "" : text.toLowerCase()
                }`}
                className="font-gilroy-bold text-gray-800 px-6 py-4 mt-2 rounded-full hover:bg-gray-800 hover:text-white transition-colors duration-200 block text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                {text}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
