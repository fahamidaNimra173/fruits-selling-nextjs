import Link from 'next/link';
import React from 'react';

function Navbar() {
  return (
    <div className="navbar z-100 bg-[#FF9D23] fixed top-0  md:px-10 lg:px-15 ">

      {/* Navbar Start */}
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn px-0 bg-[#FF9D23] border-0 shadow-none lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 20 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li className="text-2xl">
              <Link href="/">Home</Link>
            </li>
            <li className="text-2xl">
              <Link href="/allFruits">All Fruits</Link>
            </li>
            <li className="text-2xl">
              <Link href="/login">Login</Link>
            </li>
          </ul>
        </div>

        {/* Logo */}
        <Link href="/" className="btn btn-ghost font-bold text-2xl">
          FruitoPia
        </Link>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu text-[20px] font-semibold menu-horizontal px-1">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/allFruits">All Fruits</Link>
          </li>
          <li>
            <Link href="/login">Login</Link>
          </li>
        </ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end">
        <Link
          href="/login"
          className="btn bg-[#16C47F] px-9 py-3 rounded-b-lg"
        >
          Login
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
