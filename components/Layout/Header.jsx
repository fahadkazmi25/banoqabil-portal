"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "Programs",
      href: "/programs",
      hasDropdown: true,
    },
    { label: "Courses", href: "/courses" },
    { label: "Our Presence", href: "/presence" },
    { label: "Gallery", href: "/gallery" },
    { label: "FAQs", href: "/faqs" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-full bg-[#f6f7f8] shadow-md relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center ">
          {/* Logo Section */}

          <div className="flex items-center">
            <Image
              src="/bano-qabil.png"
              alt="Alkhidmat Foundation Pakistan Logo"
              width={80}
              height={80}
              priority={false}
              className="h-auto w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item, index) => (
              <div key={index} className="relative group">
                <a
                  href={item.href}
                  className="text-gray-700 hover:text-[#3380BE] font-medium text-sm transition-colors duration-200 flex items-center"
                >
                  {item.label}
                  {item.hasDropdown && (
                    <svg
                      className="ml-1 w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  )}
                </a>
                {item.hasDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="py-2">
                      <a
                        href="/programs/education"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Education
                      </a>
                      <a
                        href="/programs/healthcare"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Healthcare
                      </a>
                      <a
                        href="/programs/emergency"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Emergency Relief
                      </a>
                      <a
                        href="/programs/welfare"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Social Welfare
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/"
              className="bg-[#2C8E84] hover:bg-[#26857B] text-white px-4 py-2 rounded-3xl text-sm font-medium transition-colors duration-200"
            >
              Register Now
            </Link>
            <Link
              href="/test"
              className="bg-[#2C8E84] hover:bg-[#26857B] text-white px-4 py-2 rounded-3xl text-sm font-medium transition-colors duration-200"
            >
              Test Result/Interview
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-lg transition-all duration-300 ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
      >
        <div className="px-4 py-6 space-y-4">
          {/* Mobile Logo Text */}
          <div className="sm:hidden pb-4 border-b border-gray-200">
            <h1 className="text-lg font-semibold text-gray-800">
              ALKHIDMAT FOUNDATION PAKISTAN
            </h1>
            <p className="text-sm text-gray-600">الخدمت فاؤنڈیشن پاکستان</p>
          </div>

          {/* Mobile Navigation */}
          <nav className="">
            {navigationItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="block text-gray-700 hover:text-[#3380BE] font-medium py-2 px-3 rounded-md hover:bg-gray-50 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Action Buttons */}
          <div className="pt-4 flex flex-row justify-between border-t border-gray-200 gap-4 ">
            <Link href="/" className="w-full bg-[#2C8E84] hover:bg-[#26857B] text-center text-white py-3 rounded-4xl text-xs font-medium transition-colors duration-200">
              Register Now
            </Link>
            <Link href="/test" className="w-full bg-[#2C8E84] hover:bg-[#26857B]  text-center text-white py-3 rounded-4xl text-xs font-medium transition-colors duration-200">
              Test Result/Interview
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
