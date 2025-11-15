'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-[#ddd] z-50">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-start">
          {/* Hamburger menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[16px] hover:text-[#FF0000] transition-colors pl-2"
            aria-label="Menu"
          >
            ≡
          </button>
        </div>
      </nav>

      {/* Dropdown menu */}
      {isOpen && (
        <>
          {/* Click overlay to close menu - transparent */}
          <div
            className="fixed inset-0 z-30 bg-transparent"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-[57px] left-0 bg-white border-r border-b border-[#ddd] z-50 shadow-lg">
          <div className="flex flex-col py-2">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={`px-8 py-3 text-[11px] uppercase tracking-wide ${
                isActive('/') ? 'text-[#FF0000]' : 'text-black hover:text-[#FF0000]'
              } transition-colors`}
            >
              Work
            </Link>
            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className={`px-8 py-3 text-[11px] uppercase tracking-wide ${
                isActive('/about') ? 'text-[#FF0000]' : 'text-black hover:text-[#FF0000]'
              } transition-colors`}
            >
              About
            </Link>
          </div>
        </div>
        </>
      )}
    </>
  );
}
