"use client"; // This component uses client-side hooks for responsiveness

import React from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ModeToggle } from "@/components/theme-btn"

const Navbar = () => {
  return (
    <nav className="p-4 bg-background/50 sticky top-0 backdrop-blur border-b">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-lg font-bold">
          BLOG
        </Link>

        {/* Desktop Navigation Links and Buttons */}
        <div className="hidden md:flex space-x-4 items-center">
          <Link href="/" className="hover:scale-105 hover:font-semibold transition-transform">
            Home
          </Link>
          <Link href="/about" className="hover:scale-105 hover:font-semibold transition-transform">
            About
          </Link>
          <Link href="/contact" className="hover:scale-105 hover:font-semibold transition-transform">
            Contact
          </Link>
          {/* Login and Signup Buttons for Desktop */}
          {/* Using Link component to wrap Button for navigation, similar to a pattern observed earlier at 6:56 PM on February 13, 2026 */}
          <Link href="/login">
            <Button variant="outline" size="sm">
              Login
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">
              Sign Up
            </Button>
          </Link>
            <ModeToggle />
        </div>

        {/* Mobile Navigation (Hamburger menu using shadcn/ui Sheet) */}
        <div className="md:hidden flex items-center">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                {/* Hamburger icon */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
              </Button>
            </SheetTrigger>
            <ModeToggle />
            <SheetContent side="left" className="bg-background/80 backdrop-blur">
              <SheetHeader>
                <SheetTitle className="text-center text-xl font-bold mb-4">BLOG</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-4 mt-4">
                <Link href="/" className="hover:font-semibold transition-transform">
                  Home
                </Link>
                <Link href="/about" className="hover:font-semibold transition-transform">
                  About
                </Link>
                <Link href="/contact" className="hover:font-semibold transition-transform">
                  Contact
                </Link>
              </div>
              {/* Login and Signup Buttons for Mobile, positioned at the bottom of the sheet, similar to a memory from 3:18 PM on February 14, 2026 */}
              <div className="absolute bottom-4 w-[calc(100%-32px)] flex justify-around px-2">
                <Link href="/login">
                  <Button variant="outline" size="sm">Login</Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;