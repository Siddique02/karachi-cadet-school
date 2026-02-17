"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { usePathname } from "next/navigation";


const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Academics", href: "/academics" },
  { name: "Admissions", href: "/admissions" },
  { name: "Cadet Life", href: "/cadet-life" },
  { name: "Staff", href: "/staff" },
  { name: "Facilities", href: "/facilities" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  const isHomePage = pathname === "/";

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (isHomePage) setScrolled(latest > 50);
  });

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 px-6 py-3 transition-colors duration-300 ${
        isHomePage
          ? scrolled
            ? "bg-(--color-secondary)"
            : "bg-transparent"
          : "bg-(--color-secondary)"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center cursor-pointer">
          <Link href="/">
            <Image
              src="/logo.svg"
              alt="KCS"
              width={60}
              height={60}
            />
          </Link>
          <h1 className="text-white ml-1 text-xl font-bold">Karachi Cadet School</h1>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex md:flex-wrap space-x-6 font-heading text-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={` transition-colors cursor-pointer ${
                    isActive
                      ? "border-b-2 border-(--color-accent) text-(--color-accent)"
                      : "text-(--color-accent) hover:border-b-2 hover:border-(--color-accent)"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
        <div className="lg:hidden cursor-pointer">
          <button onClick={() => setIsOpen(!isOpen)}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="white"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="lg:hidden bg-(--color-primary) px-6 py-4 space-y-3 font-heading text-lg">
          {NAV_ITEMS.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="block hover:text-(--color-secondary) transition cursor-pointer"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </motion.nav>
  );
}