'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { getPrints } from '@/lib/api';

export default function PrintsPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [selectedView, setSelectedView] = useState<'grid' | 'slideshow'>('grid');
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [prints, setPrints] = useState<any[]>([]);
  const [allPrints, setAllPrints] = useState<any[]>([]); // Store all prints for search
  const [loading, setLoading] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showInstructions, setShowInstructions] = useState(false);

  // Fetch prints on mount
  useEffect(() => {
    async function fetchPrints() {
      setLoading(true);
      const response = await getPrints(undefined); // Fetch all prints
      if (response.success && response.data) {
        setAllPrints(response.data);
        setPrints(response.data);
      }
      setLoading(false);
    }
    fetchPrints();
  }, []);

  // Filter prints by status and search
  useEffect(() => {
    let filtered = allPrints;

    // Apply status filter
    if (statusFilter.length > 0) {
      filtered = filtered.filter(print => statusFilter.includes(print.status));
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(print =>
        print.title?.toLowerCase().includes(query) ||
        print.print_id?.toLowerCase().includes(query) ||
        print.entity_id?.toLowerCase().includes(query) ||
        print.medium?.toLowerCase().includes(query)
      );
    }

    setPrints(filtered);
  }, [statusFilter, searchQuery, allPrints]);

  const toggleStatusFilter = (status: string) => {
    if (statusFilter.includes(status)) {
      setStatusFilter(statusFilter.filter(s => s !== status));
    } else {
      setStatusFilter([...statusFilter, status]);
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'in-stock': return 'IN STOCK';
      case 'limited-edition': return 'LIMITED EDITION';
      case 'creatable': return 'CREATABLE';
      case 'sold': return 'SOLD';
      case 'reserved': return 'RESERVED';
      default: return status.toUpperCase();
    }
  };

  const nextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % prints.length);
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + prints.length) % prints.length);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[11px] text-[#666]">Loading prints...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-10 py-20">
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
            <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)} />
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
                <Link href="/contact" className="text-[11px] uppercase tracking-wide text-black hover:text-[#FF0000] transition-colors" onClick={() => setShowMenu(false)}>
                  CONTACT
                </Link>
                <Link href="/about" className="text-[11px] uppercase tracking-wide text-black hover:text-[#FF0000] transition-colors" onClick={() => setShowMenu(false)}>
                  INFO
                </Link>
                <Link href="/newsletter" className="text-[11px] uppercase tracking-wide text-black hover:text-[#FF0000] transition-colors" onClick={() => setShowMenu(false)}>
                  NEWS
                </Link>
                <Link href="/prints" className="text-[11px] uppercase tracking-wide text-black hover:text-[#FF0000] transition-colors" onClick={() => setShowMenu(false)}>
                  PRINTS
                </Link>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Left side - Status filters - below hamburger */}
      <div className="absolute top-20 left-6 flex flex-col gap-2 text-[11px]">
        <button
          onClick={() => toggleStatusFilter('in-stock')}
          className={`text-left uppercase tracking-wide transition-colors ${
            statusFilter.includes('in-stock') ? 'text-[#FF0000]' : 'text-[#666]'
          }`}
        >
          IN STOCK
        </button>
        <button
          onClick={() => toggleStatusFilter('limited-edition')}
          className={`text-left uppercase tracking-wide transition-colors ${
            statusFilter.includes('limited-edition') ? 'text-[#FF0000]' : 'text-[#666]'
          }`}
        >
          LIMITED EDITION
        </button>
        <button
          onClick={() => toggleStatusFilter('creatable')}
          className={`text-left uppercase tracking-wide transition-colors ${
            statusFilter.includes('creatable') ? 'text-[#FF0000]' : 'text-[#666]'
          }`}
        >
          CREATABLE
        </button>
        <button
          onClick={() => toggleStatusFilter('sold')}
          className={`text-left uppercase tracking-wide transition-colors ${
            statusFilter.includes('sold') ? 'text-[#FF0000]' : 'text-[#666]'
          }`}
        >
          SOLD
        </button>
      </div>

      {/* Top right - Search and Help buttons */}
      <div className="absolute top-6 right-6 flex gap-3 items-center">
        {!showSearch && (
          <button
            onClick={() => setShowInstructions(true)}
            className="text-[24px] text-black hover:text-[#FF0000] transition-colors"
            title="Help"
          >
            ?
          </button>
        )}

        {showSearch ? (
          <div className="flex items-baseline gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prints..."
              className="w-[300px] px-0 py-2 text-[14px] text-right border-0 border-b border-black outline-none bg-transparent placeholder:text-[#999]"
              autoFocus
            />
            <button
              onClick={() => {
                setShowSearch(false);
                setSearchQuery('');
              }}
              className="text-[20px] text-black hover:text-[#FF0000] transition-colors"
            >
              ×
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowSearch(true)}
            className="text-[28px] text-black hover:text-[#FF0000] transition-colors"
            title="Search"
          >
            ⌕
          </button>
        )}
      </div>

      {/* Below top right - View controls - aligned with status filters */}
      <div className="absolute top-20 right-6 flex flex-col items-end gap-1 text-[11px]">
        <button
          onClick={() => setSelectedView('grid')}
          className={`uppercase tracking-wide transition-colors ${
            selectedView === 'grid' ? 'text-[#FF0000]' : 'text-[#666]'
          }`}
        >
          GRID
        </button>
        <button
          onClick={() => setSelectedView('slideshow')}
          className={`uppercase tracking-wide transition-colors ${
            selectedView === 'slideshow' ? 'text-[#FF0000]' : 'text-[#666]'
          }`}
        >
          SLIDESHOW
        </button>
      </div>

      {/* Instructions overlay */}
      {showInstructions && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setShowInstructions(false)} />
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className="bg-white border border-black shadow-lg max-w-[600px] p-12 pointer-events-auto">
              <div className="text-[11px] text-black space-y-6">
                <div>
                  <h2 className="text-[14px] font-bold mb-4">HOW TO USE THE PRINTS PAGE</h2>

                  <div className="space-y-4">
                    <p>Browse available prints and filter by availability status.</p>

                    <div className="space-y-2">
                      <p className="font-bold">Status Filters:</p>
                      <p><span className="font-bold">IN STOCK</span> — Physical prints ready to ship</p>
                      <p><span className="font-bold">LIMITED EDITION</span> — Rare, few available</p>
                      <p><span className="font-bold">CREATABLE</span> — Can be printed on demand</p>
                      <p><span className="font-bold">SOLD</span> — Already sold</p>
                    </div>

                    <div className="space-y-2">
                      <p className="font-bold">View Modes:</p>
                      <p><span className="font-bold">GRID</span> — Browse all prints as thumbnails</p>
                      <p><span className="font-bold">SLIDESHOW</span> — Navigate through prints one at a time</p>
                    </div>

                    <p className="text-[#999]">Click any print to view the original work.</p>
                    <p className="text-[#999]">Use the search bar to find prints by title, ID, or medium.</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowInstructions(false)}
                  className="w-full py-2 text-[11px] uppercase tracking-wide border border-black text-black hover:bg-black hover:text-white transition-colors"
                >
                  Got it
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Grid View */}
      {selectedView === 'grid' && (
        <div className="w-full flex justify-center">
          <div style={{ width: '60vw' }}>
            <div className="grid grid-cols-5 gap-x-4 gap-y-6 mb-8 items-start">
              {prints.map((print) => (
                <Link
                  key={print.print_id}
                  href={`/work/${print.entity_id}`}
                  className="group cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <div className="aspect-square bg-[#f5f5f5] mb-2 relative overflow-hidden">
                    {/* Placeholder for image */}
                    <div className="w-full h-full flex items-center justify-center text-[#999] text-[9px]">
                      {print.title || print.print_id}
                    </div>
                  </div>
                  <div className="text-[9px] space-y-0.5">
                    <div className="flex justify-between">
                      <span className="text-black">{print.print_id}</span>
                      {print.price > 0 && <span className="text-[#666]">${print.price}</span>}
                    </div>
                    <div className="text-black">{print.title}</div>
                    <div className="text-[#999]">{print.size_inches}</div>
                    <div className="text-[#999]">{getStatusLabel(print.status)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Slideshow View */}
      {selectedView === 'slideshow' && prints.length > 0 && (
        <div className="w-full flex justify-center">
          <div style={{ width: '60vw' }}>
          <div className="relative">
            {/* Image */}
            <Link href={`/work/${prints[currentSlideIndex].entity_id}`}>
              <div className="aspect-[4/3] bg-[#f5f5f5] mb-6 flex items-center justify-center text-[#999] text-[11px] cursor-pointer hover:opacity-80 transition-opacity">
                {prints[currentSlideIndex].title || prints[currentSlideIndex].print_id}
              </div>
            </Link>

            {/* Navigation arrows */}
            {prints.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[24px] text-black hover:text-[#FF0000] transition-colors"
                >
                  ←
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[24px] text-black hover:text-[#FF0000] transition-colors"
                >
                  →
                </button>
              </>
            )}
          </div>

          {/* Print info */}
          <div className="text-[11px] space-y-2 max-w-[400px]">
            <div className="flex justify-between">
              <span className="text-black">{prints[currentSlideIndex].print_id}</span>
              {prints[currentSlideIndex].price > 0 && (
                <span className="text-black font-bold">${prints[currentSlideIndex].price}</span>
              )}
            </div>
            <div className="text-black text-[14px]">{prints[currentSlideIndex].title}</div>
            <div className="text-[#666]">{prints[currentSlideIndex].size_inches} · {prints[currentSlideIndex].medium}</div>
            <div className="text-[#666]">
              {getStatusLabel(prints[currentSlideIndex].status)}
              {prints[currentSlideIndex].edition_number && prints[currentSlideIndex].edition_total && (
                <> · Edition {prints[currentSlideIndex].edition_number}/{prints[currentSlideIndex].edition_total}</>
              )}
            </div>

            {/* Purchase button */}
            <div className="pt-4 flex gap-4">
              <button className="px-6 py-2 text-[11px] uppercase tracking-wide border border-black text-black hover:bg-black hover:text-white transition-colors">
                INQUIRE
              </button>
              <Link
                href={`/work/${prints[currentSlideIndex].entity_id}`}
                className="px-6 py-2 text-[11px] uppercase tracking-wide border border-black text-black hover:bg-black hover:text-white transition-colors"
              >
                VIEW WORK
              </Link>
            </div>
          </div>

          {/* Counter */}
          <div className="text-center text-[11px] text-[#999] mt-8">
            {currentSlideIndex + 1} / {prints.length}
          </div>
          </div>
        </div>
      )}

      {/* No results message */}
      {prints.length === 0 && (
        <div className="text-center text-[11px] text-[#999] mt-20">
          No prints available
        </div>
      )}
    </div>
  );
}
