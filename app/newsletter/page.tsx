'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function NewsletterPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Add newsletter subscription logic
    console.log('Email submitted:', email);
    alert('Thank you for subscribing!');
    setEmail('');
  };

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

      {/* Newsletter content */}
      <div className="flex items-end gap-4">
        <div className="text-[11px] text-black max-w-[500px]">
          <p>Subscribe to receive updates about my practice.</p>
          <p>I send emails every two weeks with new work, links, and occasional announcements.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex items-baseline">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder=""
            required
            className="w-[300px] px-0 py-2 text-[14px] text-right border-0 border-b border-[#999] outline-none bg-transparent"
          />
          <button
            type="submit"
            className="ml-12 text-[20px] text-black hover:text-[#FF0000] transition-colors"
            aria-label="Submit"
          >
            →
          </button>
        </form>
      </div>
    </div>
  );
}
