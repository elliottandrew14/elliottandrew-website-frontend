'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function AboutPage() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center px-10">
      {/* Hamburger menu - top left */}
      <div className="absolute top-6 left-6">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="text-[16px] text-black hover:text-[#FF0000] transition-colors"
          aria-label="Menu"
        >
          ☰
        </button>

        {/* Menu overlay */}
        {showMenu && (
          <>
            {/* Backdrop to close menu when clicking outside */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowMenu(false)}
            />
            <div className="absolute top-0 left-0 bg-white border border-black shadow-lg z-50 whitespace-nowrap" style={{ paddingTop: '0.75rem', paddingRight: '4rem', paddingBottom: '0.75rem', paddingLeft: '0.75rem' }}>
              <Link
                href="/"
                onClick={() => setShowMenu(false)}
                className="text-[11px] uppercase tracking-wide text-black hover:text-[#FF0000] transition-colors mb-4 block"
              >
                ELLIOTT ANDREW
              </Link>
              <div style={{ height: '1rem' }}></div>
              <div className="flex flex-col">
                <Link
                  href="/contact"
                  className="text-[11px] uppercase tracking-wide text-black hover:text-[#FF0000] transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  CONTACT
                </Link>
                <Link
                  href="/about"
                  className="text-[11px] uppercase tracking-wide text-black hover:text-[#FF0000] transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  INFO
                </Link>
                <Link
                  href="/newsletter"
                  className="text-[11px] uppercase tracking-wide text-black hover:text-[#FF0000] transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  NEWS
                </Link>
                <Link
                  href="/prints"
                  className="text-[11px] uppercase tracking-wide text-black hover:text-[#FF0000] transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  PRINTS
                </Link>
              </div>
            </div>
          </>
        )}
      </div>

      {/* About content - left-aligned in center */}
      <div className="text-left max-w-[600px]">
        <div className="text-[11px] text-black leading-relaxed space-y-4">
          <p>I am an artist, photographer and researcher.</p>
          <p>Currently I'm based in Mexico City.</p>
          <p>
            I'm accessible on{' '}
            <a
              href="https://instagram.com/elliottandrew14"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#FF0000] transition-colors"
            >
              Instagram
            </a>
            ,{' '}
            <a
              href="https://are.na/elliott-andrew"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#FF0000] transition-colors"
            >
              Are.na
            </a>
            ,{' '}
            <a
              href="https://youtube.com/@elliottandrew"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#FF0000] transition-colors"
            >
              Youtube
            </a>
            , and{' '}
            <a
              href="mailto:ejandrew@icloud.com"
              className="underline hover:text-[#FF0000] transition-colors"
            >
              ejandrew@icloud.com
            </a>
          </p>
        </div>

        {/* Links at bottom - left aligned */}
        <div className="mt-12 text-[11px] text-left">
          <Link
            href="/"
            className="text-[#999] hover:text-[#FF0000] transition-colors underline"
          >
            WORK
          </Link>
          <span className="text-[#999] mx-2">|</span>
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#999] hover:text-[#FF0000] transition-colors underline"
          >
            CV
          </a>
        </div>
      </div>
    </div>
  );
}
