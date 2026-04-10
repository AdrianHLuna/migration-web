"use client";
import { useEffect, useState } from 'react';
import Nav from './Nav';
import Link from 'next/link';
import Image from 'next/image';

export default function Header1({ variant }: { variant?: string }) {
  const [mobileToggle, setMobileToggle] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [searchToggle, setSearchToggle] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      if (currentScrollPos > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`w-full z-40 transition-all duration-300 ${
          isSticky ? 'fixed top-0 bg-white shadow-md py-4' : 'absolute top-0 bg-transparent py-6'
        } ${variant || ''}`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/">
                <Image src="/assets/images/logo/logo.svg" alt="logo" width={177} height={54} />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center">
              <Nav setMobileToggle={setMobileToggle} />
            </div>

            {/* Mobile Toggle Button */}
            <div className="lg:hidden flex items-center">
              <button
                className="text-2xl p-2"
                onClick={() => setMobileToggle(!mobileToggle)}
              >
                ☰
              </button>
            </div>

            {/* Right Side Tools */}
            <div className="hidden lg:flex items-center space-x-6">
              <button onClick={() => setSearchToggle(!searchToggle)} className="text-xl">
                🔍
              </button>
              <Link
                href="/contact"
                className="bg-primary text-white px-6 py-3 rounded-md font-medium flex items-center space-x-2 hover:bg-opacity-90 transition"
              >
                <span>Get Started</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Mobile Navigation Panel */}
          {mobileToggle && (
            <div className="lg:hidden mt-4 bg-white shadow-lg p-4 rounded-md">
              <Nav setMobileToggle={setMobileToggle} />
            </div>
          )}
        </div>
      </header>

      {/* Search Overlay */}
      {searchToggle && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center transition-opacity">
          <button
            onClick={() => setSearchToggle(false)}
            className="absolute top-8 right-8 text-white text-4xl"
          >
            ×
          </button>
          <div className="w-full max-w-2xl px-4">
            <form className="relative">
              <input
                type="search"
                className="w-full bg-transparent border-b-2 border-white text-white text-3xl py-4 focus:outline-none placeholder-gray-400"
                placeholder="Search..."
              />
            </form>
          </div>
        </div>
      )}
    </>
  );
}
