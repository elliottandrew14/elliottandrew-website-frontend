'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Creation } from '@/lib/types';
import { filterCreations, getCreations, searchCreations } from '@/lib/api';

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [creations, setCreations] = useState<Creation[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [showSearch, setShowSearch] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const itemsPerPage = 25;

  // Slideshow state
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Sort state
  const [sortBy, setSortBy] = useState<'date-new' | 'date-old' | 'title' | 'title-reverse' | 'medium' | 'type'>('date-new');

  // Get filters from URL
  const years = searchParams.getAll('year').map(Number);
  const months = searchParams.getAll('month').map(Number);
  const days = searchParams.getAll('day').map(Number);
  const mediums = searchParams.getAll('medium');
  const types = searchParams.getAll('type');
  const tags = searchParams.getAll('tag');
  const cities = searchParams.getAll('city');
  const states = searchParams.getAll('state');
  const countries = searchParams.getAll('country');
  const connections = searchParams.getAll('connections');
  const searchQuery = searchParams.get('search') || '';
  const viewFromUrl = searchParams.get('view') as 'grid' | 'slideshow' | null;
  const [viewMode, setViewMode] = useState<'grid' | 'slideshow'>(viewFromUrl || 'grid');

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      const hasAnyFilters = years.length > 0 || months.length > 0 || days.length > 0 ||
                            mediums.length > 0 || types.length > 0 || tags.length > 0 ||
                            cities.length > 0 || states.length > 0 || countries.length > 0 ||
                            connections.length > 0;

      // If there's a search query, use search API
      if (searchQuery.trim()) {
        const response = await searchCreations(searchQuery);
        if (response.success && response.data) {
          setCreations(response.data);
        }
      } else if (!hasAnyFilters) {
        // No filters and no search, get all
        const response = await getCreations(1, 10000);
        if (response.success && response.data) {
          setCreations(response.data);
        }
      } else {
        // Apply filters
        const response = await filterCreations({
          year: years.length > 0 ? years : undefined,
          month: months.length > 0 ? months : undefined,
          day: days.length > 0 ? days : undefined,
          medium: mediums.length > 0 ? mediums : undefined,
          type: types.length > 0 ? (types[0] as 'object' | 'arrangement') : undefined,
          tags: tags.length > 0 ? tags : undefined,
          city: cities.length > 0 ? cities : undefined,
          state: states.length > 0 ? states : undefined,
          country: countries.length > 0 ? countries : undefined,
          connections: connections.length > 0 ? connections : undefined,
        });
        if (response.success && response.data) {
          setCreations(response.data);
        }
      }

      setLoading(false);
    }
    fetchData();
  }, [years.join(','), months.join(','), days.join(','), mediums.join(','), types.join(','),
      tags.join(','), cities.join(','), states.join(','), countries.join(','), connections.join(','), searchQuery]);

  // Apply sorting
  const sortedCreations = [...creations].sort((a, b) => {
    switch (sortBy) {
      case 'date-new':
        // Newest first
        if (a.year !== b.year) return b.year - a.year;
        const aMonth = a.date_created_month || 0;
        const bMonth = b.date_created_month || 0;
        if (aMonth !== bMonth) return bMonth - aMonth;
        const aDay = a.date_created_day || 0;
        const bDay = b.date_created_day || 0;
        return bDay - aDay;
      case 'date-old':
        // Oldest first
        if (a.year !== b.year) return a.year - b.year;
        const aMonthOld = a.date_created_month || 0;
        const bMonthOld = b.date_created_month || 0;
        if (aMonthOld !== bMonthOld) return aMonthOld - bMonthOld;
        const aDayOld = a.date_created_day || 0;
        const bDayOld = b.date_created_day || 0;
        return aDayOld - bDayOld;
      case 'title':
        return (a.title || a.entity_id).localeCompare(b.title || b.entity_id);
      case 'title-reverse':
        return (b.title || b.entity_id).localeCompare(a.title || a.entity_id);
      case 'medium':
        return (a.medium?.join(', ') || '').localeCompare(b.medium?.join(', ') || '');
      case 'type':
        return (a.type || '').localeCompare(b.type || '');
      default:
        return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedCreations.length / itemsPerPage);
  const paginatedCreations = sortedCreations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Slideshow navigation functions
  const handlePreviousSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + sortedCreations.length) % sortedCreations.length);
  };

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % sortedCreations.length);
  };

  const hasFilters = years.length > 0 || months.length > 0 || days.length > 0 ||
                     mediums.length > 0 || types.length > 0 || tags.length > 0 ||
                     cities.length > 0 || states.length > 0 || countries.length > 0 ||
                     connections.length > 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[11px] text-[#666]">Loading results...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Selected filters - below the filters link */}
      {hasFilters && (
        <div className="absolute top-16 left-6">
          <div className="flex flex-wrap gap-3">
            {years.map((year) => (
              <span key={`y-${year}`} className="px-4 py-2 text-[11px]" style={{ border: '1px solid #FF0000', color: '#FF0000' }}>
                {year}
              </span>
            ))}
            {months.map((month) => (
              <span key={`mo-${month}`} className="px-4 py-2 text-[11px]" style={{ border: '1px solid #FF0000', color: '#FF0000' }}>
                {String(month).padStart(2, '0')}
              </span>
            ))}
            {days.map((day) => (
              <span key={`d-${day}`} className="px-4 py-2 text-[11px]" style={{ border: '1px solid #FF0000', color: '#FF0000' }}>
                {String(day).padStart(2, '0')}
              </span>
            ))}
            {mediums.map((medium) => (
              <span key={`m-${medium}`} className="px-4 py-2 text-[11px]" style={{ border: '1px solid #FF0000', color: '#FF0000' }}>
                {medium}
              </span>
            ))}
            {types.map((type) => (
              <span key={`t-${type}`} className="px-4 py-2 text-[11px]" style={{ border: '1px solid #FF0000', color: '#FF0000' }}>
                {type}
              </span>
            ))}
            {tags.map((tag) => (
              <span key={`tg-${tag}`} className="px-4 py-2 text-[11px]" style={{ border: '1px solid #FF0000', color: '#FF0000' }}>
                {tag}
              </span>
            ))}
            {cities.map((city) => (
              <span key={`c-${city}`} className="px-4 py-2 text-[11px]" style={{ border: '1px solid #FF0000', color: '#FF0000' }}>
                {city}
              </span>
            ))}
            {states.map((state) => (
              <span key={`s-${state}`} className="px-4 py-2 text-[11px]" style={{ border: '1px solid #FF0000', color: '#FF0000' }}>
                {state}
              </span>
            ))}
            {countries.map((country) => (
              <span key={`co-${country}`} className="px-4 py-2 text-[11px]" style={{ border: '1px solid #FF0000', color: '#FF0000' }}>
                {country}
              </span>
            ))}
            {connections.map((conn) => (
              <span key={`cn-${conn}`} className="px-4 py-2 text-[11px]" style={{ border: '1px solid #FF0000', color: '#FF0000' }}>
                {conn} connections
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Back to filters - top left */}
      <div className="absolute top-6 left-6 z-10">
        <Link
          href="/"
          className="text-[11px] text-[#666] hover:text-black uppercase tracking-wide"
        >
          ← Filters
        </Link>
      </div>

      {/* View mode switcher - top right */}
      <div className="absolute top-6 right-6 z-10">
        <div className="flex flex-col items-end">
          {/* View buttons */}
          <button
            onClick={() => setViewMode('grid')}
            className={`text-[11px] uppercase tracking-wide transition-colors text-right leading-tight ${
              viewMode === 'grid' ? 'text-[#FF0000]' : 'text-[#666] hover:text-black'
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setViewMode('slideshow')}
            className={`text-[11px] uppercase tracking-wide transition-colors text-right leading-tight ${
              viewMode === 'slideshow' ? 'text-[#FF0000]' : 'text-[#666] hover:text-black'
            }`}
          >
            Slideshow
          </button>

          {/* Sort buttons - only show for grid and slideshow */}
          {(viewMode === 'grid' || viewMode === 'slideshow') && (
            <>
              <button
                onClick={() => setSortBy('title')}
                className={`text-[11px] uppercase tracking-wide transition-colors text-right leading-tight ${
                  sortBy === 'title' ? 'text-[#FF0000]' : 'text-[#666] hover:text-black'
                }`}
              >
                A-Z
              </button>
              <button
                onClick={() => setSortBy('title-reverse')}
                className={`text-[11px] uppercase tracking-wide transition-colors text-right leading-tight ${
                  sortBy === 'title-reverse' ? 'text-[#FF0000]' : 'text-[#666] hover:text-black'
                }`}
              >
                Z-A
              </button>
              <button
                onClick={() => setSortBy('date-new')}
                className={`text-[11px] uppercase tracking-wide transition-colors text-right leading-tight ${
                  sortBy === 'date-new' ? 'text-[#FF0000]' : 'text-[#666] hover:text-black'
                }`}
              >
                Newest
              </button>
              <button
                onClick={() => setSortBy('date-old')}
                className={`text-[11px] uppercase tracking-wide transition-colors text-right leading-tight ${
                  sortBy === 'date-old' ? 'text-[#FF0000]' : 'text-[#666] hover:text-black'
                }`}
              >
                Oldest
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content container - 20% margins on each side (60% width) */}
      <div style={{ paddingTop: '10vh' }}>
        {/* Grid and other constrained views */}
        {(viewMode === 'grid' || viewMode === 'slideshow') && (
        <div className="w-full flex justify-center">
          <div style={{ width: '60vw' }}>
            {/* Grid View */}
          {viewMode === 'grid' && (
            <>
              {paginatedCreations.length > 0 ? (
                <>
                  <div className="grid grid-cols-5 gap-x-4 gap-y-6 mb-8 mx-auto items-start">
                  {paginatedCreations.map((creation) => {
                    // Get the first image as thumbnail, or use placeholder
                    const thumbnail = creation.images && creation.images.length > 0 ? creation.images[0] : null;
                    const isVideo = thumbnail && (thumbnail.toLowerCase().endsWith('.mp4') || thumbnail.toLowerCase().endsWith('.mov') || thumbnail.toLowerCase().endsWith('.webm'));

                    return (
                      <div key={creation.entity_id} className="flex flex-col">
                        <Link
                          href={creation.external_url || `/work/${creation.entity_id}`}
                          {...(creation.external_url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="group hover:opacity-80 transition-opacity block mb-2"
                        >
                          {thumbnail ? (
                            <div className="w-full overflow-hidden" style={{ maxHeight: '200px' }}>
                              {isVideo ? (
                                <video
                                  src={`http://localhost:3001/api/media?path=${encodeURIComponent(thumbnail)}`}
                                  autoPlay
                                  loop
                                  muted
                                  playsInline
                                  className="w-full h-auto"
                                />
                              ) : (
                                <img
                                  src={`http://localhost:3001/api/media?path=${encodeURIComponent(thumbnail)}`}
                                  alt={creation.title || creation.entity_id}
                                  className="w-full h-auto"
                                />
                              )}
                            </div>
                          ) : (
                            <div className="w-full bg-[#f5f5f5] flex flex-col items-center justify-center p-4 text-center" style={{aspectRatio: '1'}}>
                              <p className="text-[11px] font-mono mb-1">{creation.entity_id}</p>
                              <p className="text-[9px] text-[#999] mt-2">No thumbnail</p>
                            </div>
                          )}
                        </Link>
                        <div className="text-[11px] text-[#666] flex justify-between">
                          <span className="text-left">
                            {(creation.title && creation.title.toLowerCase() !== 'untitled')
                              ? creation.title
                              : creation.entity_id}
                          </span>
                          <span className="text-right">{creation.year}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center gap-2 text-[11px]">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 ${
                          currentPage === page
                            ? ' text-[#FF0000]'
                            : 'text-black hover:text-[#FF0000]'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20 text-[11px] text-[#666]">
                <p>No works found matching your filters.</p>
              </div>
            )}
          </>
        )}

        {/* Slideshow View */}
        {viewMode === 'slideshow' && (
          <>
            {sortedCreations.length > 0 ? (
              <div className="fixed inset-0 bg-white flex items-center justify-center" style={{ position: 'relative' }}>
                {(() => {
                  const currentCreation = sortedCreations[currentSlideIndex];
                  const thumbnail = currentCreation?.images?.[0]; // Only show first image (thumbnail)

                  return (
                    <>
                      {/* Main image/video display */}
                      <Link
                        href={currentCreation?.external_url || `/work/${currentCreation?.entity_id}`}
                        {...(currentCreation?.external_url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="w-full flex items-center justify-center pointer-events-auto"
                        style={{ paddingLeft: '80px', paddingRight: '80px' }}
                      >
                        {thumbnail ? (
                          thumbnail.endsWith('.mp4') || thumbnail.endsWith('.mov') ? (
                            <video
                              key={thumbnail}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="max-w-full max-h-full object-contain"
                            >
                              <source src={`http://localhost:3001/api/media?path=${encodeURIComponent(thumbnail)}`} type="video/mp4" />
                            </video>
                          ) : (
                            <img
                              src={`http://localhost:3001/api/media?path=${encodeURIComponent(thumbnail)}`}
                              alt={currentCreation.title || 'Untitled'}
                              className="max-w-full max-h-full object-contain"
                            />
                          )
                        ) : (
                          <div className="text-center">
                            <p className="text-[11px] font-mono mb-1">{currentCreation?.entity_id}</p>
                            <p className="text-[10px] italic">{currentCreation?.title || 'Untitled'}</p>
                            <p className="text-[10px] text-[#666]">{currentCreation?.year}</p>
                            <p className="text-[9px] text-[#999] mt-2">No media available</p>
                          </div>
                        )}
                      </Link>

                      {/* Info overlay - bottom left, below image */}
                      <div className="absolute pointer-events-auto" style={{ bottom: '20px', left: '80px', zIndex: 50 }}>
                        <p className="text-[11px] font-mono text-black">{currentCreation?.entity_id}</p>
                        {currentCreation?.title && (
                          <p className="text-[10px] text-[#666] mt-1">{currentCreation.title}</p>
                        )}
                        <p className="text-[10px] text-[#999] mt-1">
                          {currentSlideIndex + 1} / {sortedCreations.length}
                        </p>
                      </div>

                      {/* Slideshow controls - bottom right, below image */}
                      <div className="absolute flex items-center gap-4 pointer-events-auto" style={{ bottom: '60px', right: '80px', zIndex: 50 }}>
                        <button
                          onClick={handlePreviousSlide}
                          className="text-[16px] text-black hover:text-[#FF0000] transition-colors"
                        >
                          &lt;
                        </button>
                        <button
                          onClick={handleNextSlide}
                          className="text-[16px] text-black hover:text-[#FF0000] transition-colors"
                        >
                          &gt;
                        </button>
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="text-center py-20 text-[11px] text-[#666]">
                <p>No works to display in slideshow.</p>
              </div>
            )}
          </>
        )}
          </div>
        </div>
        )}
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><p className="text-[11px] text-[#666]">Loading...</p></div>}>
      <ResultsContent />
    </Suspense>
  );
}
