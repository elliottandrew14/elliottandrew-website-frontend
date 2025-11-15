'use client';

import { useEffect, useState } from 'react';
import { Creation } from '@/lib/types';
import { getCreations } from '@/lib/api';
import Link from 'next/link';

export default function WorkArchive() {
  const [creations, setCreations] = useState<Creation[]>([]);
  const [filteredCreations, setFilteredCreations] = useState<Creation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter states
  const [selectedYears, setSelectedYears] = useState<number[]>([]);
  const [selectedMediums, setSelectedMediums] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  // Fetch creations on mount
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const response = await getCreations(1, 100);

      if (response.success && response.data) {
        setCreations(response.data);
        setFilteredCreations(response.data);
      } else {
        setError(response.error || 'Failed to load creations');
      }

      setLoading(false);
    }

    fetchData();
  }, []);

  // Apply filters whenever filter state changes
  useEffect(() => {
    let filtered = [...creations];

    // Filter by year
    if (selectedYears.length > 0) {
      filtered = filtered.filter((c) => selectedYears.includes(c.year));
    }

    // Filter by medium
    if (selectedMediums.length > 0) {
      filtered = filtered.filter((c) =>
        selectedMediums.some((m) => c.medium?.toLowerCase().includes(m.toLowerCase()))
      );
    }

    // Filter by type
    if (selectedTypes.length > 0) {
      filtered = filtered.filter((c) => selectedTypes.includes(c.type));
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.entity_id.toLowerCase().includes(query) ||
          c.title.toLowerCase().includes(query) ||
          c.description?.toLowerCase().includes(query) ||
          c.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    setFilteredCreations(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [selectedYears, selectedMediums, selectedTypes, searchQuery, creations]);

  // Get unique values for filters
  const years = Array.from(new Set(creations.map((c) => c.year).filter(Boolean))).sort((a, b) => b - a);
  const mediums = Array.from(new Set(creations.flatMap((c) => c.medium || [])));
  const types = Array.from(new Set(creations.map((c) => c.type).filter(Boolean)));

  // Pagination
  const totalPages = Math.ceil(filteredCreations.length / itemsPerPage);
  const paginatedCreations = filteredCreations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Toggle filter
  const toggleFilter = (value: any, selected: any[], setter: Function) => {
    if (selected.includes(value)) {
      setter(selected.filter((v) => v !== value));
    } else {
      setter([...selected, value]);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1400px] mx-auto px-10 py-20 text-center">
        <p className="text-[11px] text-[#666]">Loading archive...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-[1400px] mx-auto px-10 py-20 text-center">
        <p className="text-[11px] text-[#FF0000]">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-10 py-10">
      {/* Filters Section */}
      <div className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Year Filter */}
          <div>
            <label className="block text-[10px] uppercase tracking-wide mb-2">
              Year
            </label>
            <div className="flex flex-wrap gap-2">
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => toggleFilter(year, selectedYears, setSelectedYears)}
                  className={`px-3 py-1 text-[11px] border ${
                    selectedYears.includes(year)
                      ? 'border-[#FF0000] text-[#FF0000]'
                      : 'border-[#ddd] text-black hover:border-black'
                  } transition-colors`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Medium Filter */}
          <div>
            <label className="block text-[10px] uppercase tracking-wide mb-2">
              Medium
            </label>
            <div className="flex flex-wrap gap-2">
              {mediums.map((medium) => (
                <button
                  key={medium}
                  onClick={() => toggleFilter(medium, selectedMediums, setSelectedMediums)}
                  className={`px-3 py-1 text-[11px] border ${
                    selectedMediums.includes(medium)
                      ? 'border-[#FF0000] text-[#FF0000]'
                      : 'border-[#ddd] text-black hover:border-black'
                  } transition-colors`}
                >
                  {medium}
                </button>
              ))}
            </div>
          </div>

          {/* Type Filter */}
          <div>
            <label className="block text-[10px] uppercase tracking-wide mb-2">
              Type
            </label>
            <div className="flex flex-wrap gap-2">
              {types.map((type) => (
                <button
                  key={type}
                  onClick={() => toggleFilter(type, selectedTypes, setSelectedTypes)}
                  className={`px-3 py-1 text-[11px] border ${
                    selectedTypes.includes(type)
                      ? 'border-[#FF0000] text-[#FF0000]'
                      : 'border-[#ddd] text-black hover:border-black'
                  } transition-colors`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <div>
            <label className="block text-[10px] uppercase tracking-wide mb-2">
              Search
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full px-3 py-2 text-[11px] border border-[#ddd] focus:border-black focus:outline-none"
            />
          </div>
        </div>

        {/* Active filters & results count */}
        <div className="flex justify-between items-center text-[11px] text-[#666]">
          <div>
            {filteredCreations.length} of {creations.length} works
          </div>
          {(selectedYears.length > 0 || selectedMediums.length > 0 || selectedTypes.length > 0 || searchQuery) && (
            <button
              onClick={() => {
                setSelectedYears([]);
                setSelectedMediums([]);
                setSelectedTypes([]);
                setSearchQuery('');
              }}
              className="text-[#FF0000] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Grid View */}
      {paginatedCreations.length > 0 ? (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
            {paginatedCreations.map((creation) => (
              <Link
                key={creation.entity_id}
                href={`/work/${creation.entity_id}`}
                className="group aspect-square bg-[#f5f5f5] hover:opacity-80 transition-opacity relative overflow-hidden"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <p className="text-[11px] font-mono mb-1">{creation.entity_id}</p>
                  <p className="text-[10px] italic">{creation.title || 'Untitled'}</p>
                  <p className="text-[10px] text-[#666]">{creation.year}</p>
                </div>
              </Link>
            ))}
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
                      ? 'text-[#FF0000]'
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
    </div>
  );
}
