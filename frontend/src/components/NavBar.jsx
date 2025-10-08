import React, { useState } from "react";
import cmwlogo from "../assets/cmwlogo.png";
import { Menu, X } from "lucide-react";

const Navbar = ({ onOpenCreateJobModal }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="relative w-full h-[80px] lg:absolute lg:top-[21px] lg:left-1/2 lg:-translate-x-1/2 lg:max-w-[890px]">
      <div className="w-full h-full bg-white border border-[#fcfcfc] border-solid lg:rounded-[122px] flex items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <div className="flex-shrink-0">
          <img
            src={cmwlogo}
            alt="Company Logo"
            className="h-11 w-11 object-contain"
          />
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-1">
          <a href="#" className="px-6 py-2 text-base font-bold text-[#303030] hover:bg-gray-100 rounded-lg">Home</a>
          <a href="#" className="px-6 py-2 text-base font-bold text-[#303030] hover:bg-gray-100 rounded-lg">Find Jobs</a>
          <a href="#" className="px-6 py-2 text-base font-bold text-[#303030] hover:bg-gray-100 rounded-lg">Find Talents</a>
          <a href="#" className="px-6 py-2 text-base font-bold text-[#303030] hover:bg-gray-100 rounded-lg">About us</a>
          <a href="#" className="px-6 py-2 text-base font-bold text-[#303030] hover:bg-gray-100 rounded-lg">Testimonials</a>
        </div>

        {/* Right side - Create Jobs Button + Mobile Menu */}
        <div className="flex items-center space-x-4">
          {/* Create Jobs Button */}
          <button
            onClick={onOpenCreateJobModal}
            className="bg-gradient-to-b from-[#8b5cf6] to-[#7c3aed] text-white px-4 py-2 lg:px-6 lg:py-3 rounded-full text-sm lg:text-base font-bold hover:shadow-lg transition-shadow duration-300"
          >
            <span className="hidden sm:inline">Create Jobs</span>
            <span className="sm:hidden">Create</span>
          </button>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40 mt-2 rounded-b-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Home</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Find Jobs</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Find Talents</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">About us</a>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">Testimonials</a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
