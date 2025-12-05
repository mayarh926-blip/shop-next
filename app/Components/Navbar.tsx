"use client";
import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { SiDragonframe } from "react-icons/si";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative flex justify-between items-center p-4 max-w-6xl mx-auto border-b pb-7 lg:px-0 px-4 bg-transparent z-50">
      {/* Logo */}
      <div className="flex items-center space-x-2 text-xl sm:text-2xl italic font-bold bg-clip-text text-transparent bg-linear-to-r from-white to-amber-500">
        <span>DRAGON</span>
        <span><SiDragonframe color="orange" size={35}/></span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex">
        <ul className="flex gap-4 lg:gap-7 text-base lg:text-lg font-medium text-white p-2 rounded-xl">
          <li>
            <Link href="/" className="hover:text-amber-500 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/servers" className="hover:text-amber-500 transition-colors">
              Service
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-amber-500 transition-colors">
              Contact
            </Link>
          </li>
        </ul>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-white text-2xl focus:outline-none z-50 relative"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute md:hidden top-full left-0 right-0 bg-black border-b border-amber-500 z-50 shadow-2xl">
          <ul className="flex flex-col gap-2 p-4 text-lg font-medium text-white">
            <li>
              <Link
                href="/"
                className="block hover:text-amber-500 transition-colors py-3 px-4 rounded-lg hover:bg-amber-500 hover:bg-opacity-10"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/servers"
                className="block hover:text-amber-500 transition-colors py-3 px-4 rounded-lg hover:bg-amber-500 hover:bg-opacity-10"
                onClick={() => setIsOpen(false)}
              >
                Service
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="block hover:text-amber-500 transition-colors py-3 px-4 rounded-lg hover:bg-amber-500 hover:bg-opacity-10"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;