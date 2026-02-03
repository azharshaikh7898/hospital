"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container-custom">
        <div className="flex justify-between items-center h-20">
          <div className="text-2xl font-bold">
            <Link href="/">Medicare</Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Desktop menu */}
          <ul className="hidden md:flex space-x-8">
            <li>
              <Link href="/" className="hover:text-blue-200">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-blue-200">
                Services
              </Link>
            </li>
            <li>
              <Link href="/doctors" className="hover:text-blue-200">
                Doctors
              </Link>
            </li>
            <li>
              <Link href="/appointments" className="hover:text-blue-200">
                Appointments
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-200">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <ul className="md:hidden pb-4 space-y-2">
            <li>
              <Link href="/" className="block py-2 hover:text-blue-200">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="block py-2 hover:text-blue-200">
                Services
              </Link>
            </li>
            <li>
              <Link href="/doctors" className="block py-2 hover:text-blue-200">
                Doctors
              </Link>
            </li>
            <li>
              <Link href="/appointments" className="block py-2 hover:text-blue-200">
                Appointments
              </Link>
            </li>
            <li>
              <Link href="/contact" className="block py-2 hover:text-blue-200">
                Contact
              </Link>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
}
