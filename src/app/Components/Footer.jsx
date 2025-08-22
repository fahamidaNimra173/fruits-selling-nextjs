import React from "react";

export default function Footer() {
  return (
   <footer className="footer bg-[#FF9D23] flex flex-col px-2 md:items-center justify-center md:flex-row md:px-10 py-10 text-black rounded">
  {/* Navigation Links */}
  <nav className="flex flex-col sm:flex-row justify-center sm:justify-center gap-4 mb-4">
    <a href="/about" className="link link-hover text-center sm:text-left">About Us</a>
    <a href="/contact" className="link link-hover text-center sm:text-left">Contact</a>
    <a href="/jobs" className="link link-hover text-center sm:text-left">Jobs</a>
    <a href="/press" className="link link-hover text-center sm:text-left">Press Kit</a>
  </nav>

  {/* Social Icons / Logo */}
  <nav className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-4">
    {/* Social Icons */}
    <div className="flex gap-4">
      <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className="fill-current"
        >
          <path d="M24 4.557c-…"></path>
        </svg>
      </a>

      <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className="fill-current"
        >
          <path d="M19.615 3.184c-…"></path>
        </svg>
      </a>
    </div>

    {/* Logo */}
    <div className="flex flex-col items-center">
      <a href="/" target="_blank" rel="noopener noreferrer">
        <img
          src="https://i.ibb.co.com/dwd0T9tm/kiwi-7356757-1280.png"
          alt="Fruitopia Logo"
          className="h-16 w-auto sm:h-20"
        />
      </a>
      <h1 className="text-lg font-bold mt-1">FruitoPia</h1>
    </div>
  </nav>

  {/* Copyright */}
  <p className="text-sm text-center">
    © 2025 Fruitopia. All rights reserved.
  </p>
</footer>

  );
}
