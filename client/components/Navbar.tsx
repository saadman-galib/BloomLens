"use client";

import Link from "next/link";
import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  currentPage?: string;
}

export default function Navbar({ currentPage }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-gray-900 hover:text-green-600 transition-colors"
          >
            <Leaf className="w-6 h-6 text-green-600" />
            <span>BloomLens</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                currentPage === "home" ? "text-green-600" : "text-gray-700"
              }`}
            >
              Home
            </Link>
            <Link
              href="/explore"
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                currentPage === "explore" ? "text-green-600" : "text-gray-700"
              }`}
            >
              Explore
            </Link>
            <Link
              href="/stories"
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                currentPage === "stories" ? "text-green-600" : "text-gray-700"
              }`}
            >
              Stories
            </Link>
            <Link
              href="/about"
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                currentPage === "about" ? "text-green-600" : "text-gray-700"
              }`}
            >
              About
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-2 text-gray-700 hover:bg-green-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/explore"
              className="block px-4 py-2 text-gray-700 hover:bg-green-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              Explore
            </Link>
            <Link
              href="/stories"
              className="block px-4 py-2 text-gray-700 hover:bg-green-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              Stories
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-gray-700 hover:bg-green-50 rounded"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
