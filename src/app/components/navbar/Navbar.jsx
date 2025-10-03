"use client";
import React, { useState } from "react";
import { IoMdMenu, IoMdClose } from "react-icons/io";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-[#F7E8FD] min-h-max">
      <div className="md:w-[80%] mx-auto">
        <section className="p-5 bg-[#F7E8FD] text-black flex justify-center">
          {/* Navbar */}
          <nav className="relative md:w-[580px] w-full h-[60px] mt-13 border-gray-300 rounded-2xl mx-auto bg-[#FFFFFF] shadow-sm">
            <div className="flex justify-between items-center px-4 h-full">
              {/* Logo */}
              <h1 className="font-bold text-3xl md:text-4xl text-black">MAH</h1>

              {/* Desktop Links */}
              <ul className="hidden md:flex text-xl font-semibold items-center gap-8">
                <li><a href="">Project</a></li>
                <li><a href="">Service</a></li>
                <li><a href="">About</a></li>
                <li><a href="">Reviews</a></li>
              </ul>

              {/* Desktop Button */}
              <button className="hidden md:block bg-black text-gray-100 text-lg hover:bg-purple-600 hover:text-black hover:scale-110 transition duration-700 hover:scale-110 px-8 py-2 rounded-lg transition">
                Hire me
              </button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden text-3xl"
              >
                {isOpen ? <IoMdClose /> : <IoMdMenu />}
              </button>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
              <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-b-2xl p-5 md:hidden">
                <ul className="flex flex-col gap-4 text-lg font-semibold">
                  <li><a href="">Project</a></li>
                  <li><a href="">Service</a></li>
                  <li><a href="">About</a></li>
                  <li><a href="">Reviews</a></li>
                </ul>
                <button className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-purple-600 transform hover:scale-90 
               transition duration-300 ease-in-out">
                  Hire me
                </button>
              </div>
            )}
          </nav>
        </section>
      </div>
    </div>
  );
};

export default Navbar;