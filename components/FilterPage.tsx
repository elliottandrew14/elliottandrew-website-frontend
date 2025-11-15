"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Creation } from "@/lib/types";
import { getCreations, searchCreations } from "@/lib/api";

export default function FilterPage() {
  const router = useRouter();
  const [creations, setCreations] = useState<Creation[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [selectedYears, setSelectedYears] = useState<number[]>([]);
  const [selectedMonths, setSelectedMonths] = useState<number[]>([]);
  const [selectedDays, setSelectedDays] = useState<number[]>([]);
  const [selectedMediums, setSelectedMediums] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedSelections, setSelectedSelections] = useState<string[]>([]);
  const [selectedContexts, setSelectedContexts] = useState<string[]>([]);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [selectedConnectionCounts, setSelectedConnectionCounts] = useState<string[]>([]);

  // Global filter mode (true = ALL, false = ANY)
  const [filterMode, setFilterMode] = useState(false); // Default to ANY

  // Expanded state for categories
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [selectedView, setSelectedView] = useState<'grid' | 'slideshow'>('grid');
  const [showSearch, setShowSearch] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState<Creation[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  // Check if user has seen instructions before
  useEffect(() => {
    const hasSeenInstructions = localStorage.getItem('hasSeenInstructions');
    if (!hasSeenInstructions) {
      setShowInstructions(true);
    }
  }, []);

  // Fetch creations on mount
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const response = await getCreations(1, 100);
      if (response.success && response.data) {
        setCreations(response.data);
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  // Search suggestions with debouncing
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const timer = setTimeout(async () => {
      const response = await searchCreations(searchQuery);
      if (response.success && response.data) {
        setSearchSuggestions(response.data.slice(0, 8)); // Limit to 8 suggestions
        setShowSuggestions(true);
      } else {
        setSearchSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Get unique values for filters
  const years = Array.from(
    new Set(creations.map((c) => c.year).filter(Boolean)),
  ).sort((a, b) => b - a);

  const months = Array.from(
    new Set(creations.map((c) => c.date_created_month).filter((m): m is number => m !== null && m !== undefined)),
  ).sort((a, b) => a - b);

  const days = Array.from(
    new Set(creations.map((c) => c.date_created_day).filter((d): d is number => d !== null && d !== undefined)),
  ).sort((a, b) => a - b);

  const mediums = Array.from(
    new Set(creations.flatMap((c) => c.medium || [])),
  ).sort();
  const materials = Array.from(
    new Set(creations.flatMap((c) => c.materials || [])),
  ).sort();
  const types = Array.from(
    new Set(creations.map((c) => c.type).filter(Boolean)),
  ).sort();

  // Extract tags (tags is always an array in the schema)
  const allTags = creations.flatMap((c) => c.tags || []);
  const tags = Array.from(new Set(allTags)).sort();

  // Extract selections (selections is an array like tags)
  const allSelections = creations.flatMap((c) => c.selections || []);
  const selections = Array.from(new Set(allSelections)).sort();

  // Extract contexts and formats
  const contexts = Array.from(
    new Set(creations.map((c) => c.context).filter(Boolean)),
  ).sort();

  const formats = Array.from(
    new Set(creations.flatMap((c) => c.format || [])),
  ).sort();

  // Extract location components
  const cities = Array.from(
    new Set(creations.map((c) => c.city).filter(Boolean)),
  ).sort();

  const states = Array.from(
    new Set(creations.map((c) => c.state).filter(Boolean)),
  ).sort();

  const countries = Array.from(
    new Set(creations.map((c) => c.country).filter(Boolean)),
  ).sort();

  // Extract connection counts
  const connectionCounts = Array.from(
    new Set(creations.map((c) => {
      const count = c.connection_count || 0;
      if (count >= 5) return '5+';
      return count.toString();
    }))
  ).sort((a, b) => {
    if (a === '5+') return 1;
    if (b === '5+') return -1;
    return parseInt(a) - parseInt(b);
  });

  // Close instructions overlay
  const closeInstructions = () => {
    setShowInstructions(false);
    localStorage.setItem('hasSeenInstructions', 'true');
  };

  // Toggle filter selection
  const toggleFilter = (value: any, selected: any[], setter: Function) => {
    if (selected.includes(value)) {
      setter(selected.filter((v) => v !== value));
    } else {
      setter([...selected, value]);
    }
  };

  // Toggle category expansion
  const toggleCategory = (category: string) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedYears([]);
    setSelectedMonths([]);
    setSelectedDays([]);
    setSelectedMediums([]);
    setSelectedMaterials([]);
    setSelectedTypes([]);
    setSelectedTags([]);
    setSelectedSelections([]);
    setSelectedContexts([]);
    setSelectedFormats([]);
    setSelectedCities([]);
    setSelectedStates([]);
    setSelectedCountries([]);
    setSelectedConnectionCounts([]);
    setExpandedCategory(null);
  };

  // Navigate to results with filters
  const goToResults = () => {
    const params = new URLSearchParams();
    if (selectedYears.length > 0) {
      selectedYears.forEach((y) => params.append("year", y.toString()));
    }
    if (selectedMonths.length > 0) {
      selectedMonths.forEach((m) => params.append("month", m.toString()));
    }
    if (selectedDays.length > 0) {
      selectedDays.forEach((d) => params.append("day", d.toString()));
    }
    if (selectedMediums.length > 0) {
      selectedMediums.forEach((m) => params.append("medium", m));
    }
    if (selectedMaterials.length > 0) {
      selectedMaterials.forEach((m) => params.append("material", m));
    }
    if (selectedTypes.length > 0) {
      selectedTypes.forEach((t) => params.append("type", t));
    }
    if (selectedTags.length > 0) {
      selectedTags.forEach((t) => params.append("tag", t));
    }
    if (selectedSelections.length > 0) {
      selectedSelections.forEach((s) => params.append("selection", s));
    }
    if (selectedContexts.length > 0) {
      selectedContexts.forEach((c) => params.append("context", c));
    }
    if (selectedFormats.length > 0) {
      selectedFormats.forEach((f) => params.append("format", f));
    }
    if (selectedCities.length > 0) {
      selectedCities.forEach((c) => params.append("city", c));
    }
    if (selectedStates.length > 0) {
      selectedStates.forEach((s) => params.append("state", s));
    }
    if (selectedCountries.length > 0) {
      selectedCountries.forEach((c) => params.append("country", c));
    }
    if (selectedConnectionCounts.length > 0) {
      selectedConnectionCounts.forEach((c) => params.append("connections", c));
    }
    if (searchQuery.trim()) {
      params.append("search", searchQuery.trim());
    }
    // Add selected view mode
    params.append("view", selectedView);
    // Add global filter mode (true = ALL, false = ANY)
    params.append("filter_mode", filterMode ? "all" : "any");
    router.push(`/results?${params.toString()}`);
  };

  // Handle search on Enter key
  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      goToResults();
    }
  };

  const hasFilters =
    selectedYears.length > 0 ||
    selectedMonths.length > 0 ||
    selectedDays.length > 0 ||
    selectedMediums.length > 0 ||
    selectedMaterials.length > 0 ||
    selectedTypes.length > 0 ||
    selectedTags.length > 0 ||
    selectedCities.length > 0 ||
    selectedStates.length > 0 ||
    selectedCountries.length > 0 ||
    selectedConnectionCounts.length > 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[11px] text-[#666]">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-32 py-20 pt-16 pb-32 relative">
      {/* Instructions overlay */}
      {showInstructions && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50" />

          {/* Instructions content */}
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className="bg-white border border-black shadow-lg max-w-[600px] p-12 pointer-events-auto">
              <div className="text-[11px] text-black space-y-6">
                <div>
                  <h2 className="text-[14px] font-bold mb-4">HOW TO USE THE ARCHIVE</h2>

                  <div className="space-y-4">
                    <p>Select filters to explore the collection. Click on filter values to add them to your selection.</p>

                    <div className="space-y-2">
                      <p className="font-bold">Filter Modes:</p>
                      <p><span className="font-bold">ANY</span> — Shows works that match at least one selected value</p>
                      <p><span className="font-bold">ALL</span> — Shows works that match all selected values</p>
                      <p className="text-[#999] mt-2">Toggle between modes using the ANY/ALL button at the bottom right.</p>
                    </div>

                    <div className="space-y-2">
                      <p className="font-bold">View Modes:</p>
                      <p><span className="font-bold">GRID</span> — Browse all works as thumbnails</p>
                      <p><span className="font-bold">SLIDESHOW</span> — Navigate through works one at a time</p>
                    </div>

                    <p className="text-[#999]">Selected filters appear at the top. Click any to remove it.</p>
                  </div>
                </div>

                <button
                  onClick={closeInstructions}
                  className="w-full py-2 text-[11px] uppercase tracking-wide border border-black text-black hover:bg-black hover:text-white transition-colors"
                >
                  Got it
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Top left - Hamburger menu */}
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
                <Link
                  href="/instructions"
                  className="text-[11px] uppercase tracking-wide text-black hover:text-[#FF0000] transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  INSTRUCTIONS
                </Link>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Selected filters - centered top, same line as hamburger */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 flex gap-2">
        {hasFilters && (
          <div className="flex flex-wrap gap-2 justify-center">
            {selectedYears.map((year) => (
              <button
                key={`year-${year}`}
                onClick={() =>
                  toggleFilter(year, selectedYears, setSelectedYears)
                }
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {year}
                <span>×</span>
              </button>
            ))}
            {selectedMediums.map((medium) => (
              <button
                key={`medium-${medium}`}
                onClick={() =>
                  toggleFilter(medium, selectedMediums, setSelectedMediums)
                }
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {medium}
                <span>×</span>
              </button>
            ))}
            {selectedMaterials.map((material) => (
              <button
                key={`material-${material}`}
                onClick={() =>
                  toggleFilter(material, selectedMaterials, setSelectedMaterials)
                }
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {material}
                <span>×</span>
              </button>
            ))}
            {selectedTypes.map((type) => (
              <button
                key={`type-${type}`}
                onClick={() =>
                  toggleFilter(type, selectedTypes, setSelectedTypes)
                }
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {type}
                <span>×</span>
              </button>
            ))}
            {selectedTags.map((tag) => (
              <button
                key={`tag-${tag}`}
                onClick={() => toggleFilter(tag, selectedTags, setSelectedTags)}
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {tag}
                <span>×</span>
              </button>
            ))}
            {selectedMonths.map((month) => (
              <button
                key={`month-${month}`}
                onClick={() => toggleFilter(month, selectedMonths, setSelectedMonths)}
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {String(month).padStart(2, '0')}
                <span>×</span>
              </button>
            ))}
            {selectedDays.map((day) => (
              <button
                key={`day-${day}`}
                onClick={() => toggleFilter(day, selectedDays, setSelectedDays)}
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {String(day).padStart(2, '0')}
                <span>×</span>
              </button>
            ))}
            {selectedCities.map((city) => (
              <button
                key={`city-${city}`}
                onClick={() =>
                  toggleFilter(city, selectedCities, setSelectedCities)
                }
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {city}
                <span>×</span>
              </button>
            ))}
            {selectedStates.map((state) => (
              <button
                key={`state-${state}`}
                onClick={() =>
                  toggleFilter(state, selectedStates, setSelectedStates)
                }
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {state}
                <span>×</span>
              </button>
            ))}
            {selectedCountries.map((country) => (
              <button
                key={`country-${country}`}
                onClick={() =>
                  toggleFilter(country, selectedCountries, setSelectedCountries)
                }
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {country}
                <span>×</span>
              </button>
            ))}
            {selectedConnectionCounts.map((count) => (
              <button
                key={`conn-${count}`}
                onClick={() =>
                  toggleFilter(count, selectedConnectionCounts, setSelectedConnectionCounts)
                }
                className="px-24 py-3 text-[11px] flex items-center gap-12 transition-colors"
                style={{
                  border: '1px solid black',
                  color: 'black'
                }}
              >
                {count} connections
                <span>×</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Search and Help buttons - top right */}
      <div className="absolute top-6 right-6 flex gap-3 items-center">
        {!showSearch && (
          <button
            onClick={() => setShowInstructions(true)}
            className="text-[24px] text-black hover:text-[#FF0000] transition-colors"
            title="How to use"
          >
            ?
          </button>
        )}
        <button
          onClick={() => {
            setShowSearch(!showSearch);
            if (showSearch) {
              setSearchQuery('');
              setShowSuggestions(false);
            }
          }}
          className="text-[28px] text-black hover:text-[#FF0000] transition-colors"
          title={showSearch ? "Close search" : "Search"}
        >
          {showSearch ? '×' : '⌕'}
        </button>
        {showSearch && (
          <div className="flex items-center gap-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search all..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearchKeyPress}
                autoFocus
                className="px-0 py-2 text-[14px] text-right border-0 border-b border-black outline-none w-[300px] bg-transparent placeholder:text-[#999]"
              />

              {/* Search suggestions dropdown */}
              {showSuggestions && searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 mt-2 w-[300px] bg-white z-50 max-h-[400px] overflow-y-auto">
                {searchSuggestions.map((creation) => (
                  <Link
                    key={creation.entity_id}
                    href={creation.external_url || `/work/${creation.entity_id}`}
                    {...(creation.external_url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    onClick={() => {
                      setShowSuggestions(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center gap-3 px-3 hover:bg-[#f5f5f5] transition-colors"
                    style={{ borderBottom: '0.5px solid black' }}
                  >
                    {creation.images && creation.images.length > 0 ? (
                      <img
                        src={`http://localhost:3001/api/media?path=${encodeURIComponent(creation.images[0])}`}
                        alt={creation.title || creation.entity_id}
                        className="w-12 h-12 object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-[#f5f5f5] flex items-center justify-center flex-shrink-0">
                        <span className="text-[8px] text-[#999]">No image</span>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] mb-1">
                        <span className="font-mono text-[#999]">{creation.entity_id}</span>
                        <span className="text-black" style={{ marginLeft: '1rem' }}>{creation.title || 'Untitled'}</span>
                      </p>
                      <p className="text-[10px] text-[#666]">
                        {creation.year} | {creation.medium || 'No medium'}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
            </div>
          </div>
        )}
      </div>

      {/* Categories section - centered */}
      <div className="w-full max-w-[1200px] mx-auto flex-1 flex flex-col justify-center">
        {/* 7 Column Layout for Filter Categories */}
        <div className="grid grid-cols-7 gap-0 w-full">
          {/* COLUMN 1: SELECTIONS */}
          <div className="space-y-6">
          {/* Selections Category */}
          {selections.length > 0 && (
            <div>
              <button
                onClick={() => toggleCategory("selections")}
                className={`w-full text-left text-[11px] uppercase tracking-wide py-2 transition-colors ${
                  selectedSelections.length > 0
                    ? "text-[#FF0000]"
                    : "text-black"
                }`}
              >
                Selections {selectedSelections.length > 0 && `(${selectedSelections.length})`}
              </button>
              {(
                <div className="mt-3 flex flex-wrap gap-2">
                  {selections.map((selection) => (
                    <button
                      key={selection}
                      onClick={() =>
                        toggleFilter(selection, selectedSelections, setSelectedSelections)
                      }
                      className={`px-3 py-1 text-[11px] border transition-colors ${
                        selectedSelections.includes(selection)
                          ? "border-[#FF0000] text-[#FF0000] bg-[#FF0000]/5"
                          : "border-[#ddd] text-[#999] hover:border-black"
                      }`}
                    >
                      {selection}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          </div>

          {/* COLUMN 2: DATE FILTERS */}
          <div>
            {/* Year Category */}
            <div>
            <div className="w-full text-left text-[11px] uppercase tracking-wide text-black mb-1">
              YEAR
            </div>
              <div className="flex flex-col">
                {years.map((year) => (
                  <button
                    key={year}
                    onClick={() =>
                      toggleFilter(year, selectedYears, setSelectedYears)
                    }
                    className={`text-left text-[11px] transition-colors mb-1 ${
                      selectedYears.includes(year)
                        ? "text-[#FF0000]"
                        : "text-[#999]"
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
          </div>

          {/* Spacer between Year and Month */}
          <div style={{ height: '2rem' }}></div>

          {/* Month Category */}
          <div>
            <div className="w-full text-left text-[11px] uppercase tracking-wide text-black mb-1">
              MONTH
            </div>
              <div className="flex flex-col">
                {months.map((month) => (
                  <button
                    key={month}
                    onClick={() =>
                      toggleFilter(month, selectedMonths, setSelectedMonths)
                    }
                    className={`text-left text-[11px] transition-colors mb-1 ${
                      selectedMonths.includes(month)
                        ? "text-[#FF0000]"
                        : "text-[#999]"
                    }`}
                  >
                    {String(month).padStart(2, '0')}
                  </button>
                ))}
              </div>
          </div>

          {/* Spacer between Month and Day */}
          <div style={{ height: '2rem' }}></div>

          {/* Day Category */}
          <div>
            <div className="w-full text-left text-[11px] uppercase tracking-wide text-black mb-1">
              DAY
            </div>
              <div className="flex flex-col">
                {days.map((day) => (
                  <button
                    key={day}
                    onClick={() =>
                      toggleFilter(day, selectedDays, setSelectedDays)
                    }
                    className={`text-left text-[11px] transition-colors mb-1 ${
                      selectedDays.includes(day)
                        ? "text-[#FF0000]"
                        : "text-[#999]"
                    }`}
                  >
                    {String(day).padStart(2, '0')}
                  </button>
                ))}
              </div>
          </div>
          </div>

          {/* COLUMN 3: LOCATION FILTERS */}
          <div>
            {/* Country Category */}
            {countries.length > 0 && (
              <>
              <div>
                <button
                  onClick={() => toggleCategory("country")}
                  className={`text-left text-[11px] uppercase tracking-wide mb-1 transition-colors ${
                    selectedCountries.length > 0 ? "text-[#FF0000]" : "text-black"
                  }`}
                >
                  Country {selectedCountries.length > 0 && `(${selectedCountries.length})`}
                </button>
                <div className="flex flex-col">
                    {countries.map((country) => (
                      <button
                        key={country}
                        onClick={() =>
                          toggleFilter(
                            country,
                            selectedCountries,
                            setSelectedCountries,
                          )
                        }
                        className={`text-left text-[11px] transition-colors ${
                          selectedCountries.includes(country)
                            ? "text-[#FF0000]"
                            : "text-[#999] hover:text-[#FF0000]"
                        }`}
                      >
                        {country}
                      </button>
                    ))}
                </div>
              </div>
              <div style={{ height: '2rem' }}></div>
              </>
            )}

            {/* City Category */}
            {cities.length > 0 && (
              <div>
                <button
                  onClick={() => toggleCategory("city")}
                  className={`text-left text-[11px] uppercase tracking-wide mb-1 transition-colors ${
                    selectedCities.length > 0 ? "text-[#FF0000]" : "text-black"
                  }`}
                >
                  City {selectedCities.length > 0 && `(${selectedCities.length})`}
                </button>
                {(
                  <div className="flex flex-col">
                    {cities.map((city) => (
                      <button
                        key={city}
                        onClick={() =>
                          toggleFilter(city, selectedCities, setSelectedCities)
                        }
                        className={`text-left text-[11px] transition-colors ${
                          selectedCities.includes(city)
                            ? "text-[#FF0000]"
                            : "text-[#999] hover:text-[#FF0000]"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* COLUMN 4: MEDIUM, MATERIALS & FORMAT FILTERS */}
          <div>
          {/* Medium Category */}
          <div>
            <div className={`text-left text-[11px] uppercase tracking-wide mb-1 transition-colors ${
              selectedMediums.length > 0 ? "text-[#FF0000]" : "text-black"
            }`}>
              MEDIUM {selectedMediums.length > 0 && `(${selectedMediums.length})`}
            </div>
            <div className="flex flex-col">
              {mediums.map((medium) => (
                <button
                  key={medium}
                  onClick={() =>
                    toggleFilter(medium, selectedMediums, setSelectedMediums)
                  }
                  className={`text-left text-[11px] transition-colors mb-1 ${
                    selectedMediums.includes(medium)
                      ? "text-[#FF0000]"
                      : "text-[#999]"
                  }`}
                >
                  {medium}
                </button>
              ))}
            </div>
          </div>

          {/* Spacer between Medium and Materials */}
          <div style={{ height: '2rem' }}></div>

          {/* Materials Category */}
          {materials.length > 0 && (
            <div>
              <div className={`text-left text-[11px] uppercase tracking-wide mb-1 transition-colors ${
                selectedMaterials.length > 0 ? "text-[#FF0000]" : "text-black"
              }`}>
                MATERIALS {selectedMaterials.length > 0 && `(${selectedMaterials.length})`}
              </div>
              <div className="flex flex-col">
                {materials.map((material) => (
                  <button
                    key={material}
                    onClick={() =>
                      toggleFilter(material, selectedMaterials, setSelectedMaterials)
                    }
                    className={`text-left text-[11px] transition-colors mb-1 ${
                      selectedMaterials.includes(material)
                        ? "text-[#FF0000]"
                        : "text-[#999]"
                    }`}
                  >
                    {material}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Spacer between Materials and Format */}
          {materials.length > 0 && <div style={{ height: '2rem' }}></div>}

          {/* Format Category */}
          <div>
            <div className={`w-full text-left text-[11px] uppercase tracking-wide mb-1 transition-colors ${
              selectedFormats.length > 0 ? "text-[#FF0000]" : "text-black"
            }`}>
              FORMAT {selectedFormats.length > 0 && `(${selectedFormats.length})`}
            </div>
            <div className="flex flex-col">
              {formats.map((format) => (
                <button
                  key={format}
                  onClick={() =>
                    toggleFilter(format, selectedFormats, setSelectedFormats)
                  }
                  className={`text-left text-[11px] transition-colors mb-1 ${
                    selectedFormats.includes(format)
                      ? "text-[#FF0000]"
                      : "text-[#999]"
                  }`}
                >
                  {format}
                </button>
              ))}
            </div>
          </div>
          </div>

          {/* COLUMN 5: TAGS FILTER */}
          <div className="space-y-6">
          {/* Tags Category */}
          {tags.length > 0 && (
            <div>
              <button
                onClick={() => toggleCategory("tags")}
                className={`text-left text-[11px] uppercase tracking-wide py-2 mb-1 transition-colors ${
                  selectedTags.length > 0
                    ? "text-[#FF0000]"
                    : "text-black"
                }`}
              >
                Tags {selectedTags.length > 0 && `(${selectedTags.length})`}
              </button>
              {(
                <div className="flex flex-col">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() =>
                        toggleFilter(tag, selectedTags, setSelectedTags)
                      }
                      className={`text-left text-[11px] transition-colors ${
                        selectedTags.includes(tag)
                          ? "text-[#FF0000]"
                          : "text-[#999] hover:text-[#FF0000]"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          </div>

          {/* COLUMN 6: CONTEXT & CONNECTIONS FILTER */}
          <div className="space-y-6">
          {/* Context Category */}
          {contexts.length > 0 && (
            <div>
              <div className={`text-left text-[11px] uppercase tracking-wide mb-1 transition-colors ${
                selectedContexts.length > 0 ? "text-[#FF0000]" : "text-black"
              }`}>
                CONTEXT {selectedContexts.length > 0 && `(${selectedContexts.length})`}
              </div>
              <div className="flex flex-col">
                {contexts.map((context) => (
                  <button
                    key={context}
                    onClick={() =>
                      toggleFilter(context, selectedContexts, setSelectedContexts)
                    }
                    className={`text-left text-[11px] transition-colors mb-1 ${
                      selectedContexts.includes(context)
                        ? "text-[#FF0000]"
                        : "text-[#999]"
                    }`}
                  >
                    {context}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Spacer between Context and Connections */}
          {contexts.length > 0 && connectionCounts.length > 0 && <div style={{ height: '2rem' }}></div>}

          {/* Connections Category */}
          {connectionCounts.length > 0 && (
            <div>
              <button
                onClick={() => toggleCategory("connections")}
                className={`text-left text-[11px] uppercase tracking-wide mb-1 transition-colors ${
                  selectedConnectionCounts.length > 0
                    ? "text-[#FF0000]"
                    : "text-black"
                }`}
              >
                Connections{" "}
                {selectedConnectionCounts.length > 0 &&
                  `(${selectedConnectionCounts.length})`}
              </button>
              {(
                <div className="mt-3 flex flex-wrap gap-2">
                  {connectionCounts.map((count) => (
                    <button
                      key={count}
                      onClick={() =>
                        toggleFilter(
                          count,
                          selectedConnectionCounts,
                          setSelectedConnectionCounts,
                        )
                      }
                      className={`px-3 py-1 text-[11px] border transition-colors ${
                        selectedConnectionCounts.includes(count)
                          ? "border-[#FF0000] text-[#FF0000] bg-[#FF0000]/5"
                          : "border-[#ddd] text-[#999] hover:border-black"
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          </div>

          {/* COLUMN 7: VIEW CONTROLS */}
          <div className="space-y-6 flex flex-col items-end">
            <div>
              <div className="mt-1 flex flex-col items-end py-2">
                <button
                  onClick={() => setSelectedView('grid')}
                  className={`text-right text-[11px] uppercase tracking-wide transition-colors ${
                    selectedView === 'grid' ? 'text-[#FF0000]' : 'text-[#666]'
                  }`}
                >
                  GRID
                </button>
                <button
                  onClick={() => setSelectedView('slideshow')}
                  className={`text-right text-[11px] uppercase tracking-wide transition-colors ${
                    selectedView === 'slideshow' ? 'text-[#FF0000]' : 'text-[#666]'
                  }`}
                >
                  SLIDESHOW
                </button>

                {/* Spacer between view modes and filter mode */}
                <div style={{ height: '1.5rem' }}></div>

                {/* Filter mode toggle */}
                <button
                  onClick={() => setFilterMode(!filterMode)}
                  className="text-right text-[11px] uppercase tracking-wide text-[#FF0000] hover:text-black transition-colors"
                  title={filterMode ? "Matching ALL selected filters" : "Matching ANY selected filters"}
                >
                  {filterMode ? 'ALL' : 'ANY'}
                </button>

                {/* Spacer between filter mode and action buttons */}
                <div style={{ height: '1.5rem' }}></div>

                <div style={{ backgroundColor: '#000', padding: '0.25rem 0.75rem', display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={clearFilters}
                    className="text-right text-[16px] transition-colors"
                    style={{ backgroundColor: 'transparent', color: '#fff' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#FF0000'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#fff'}
                    title="Clear filters"
                  >
                    ⟳
                  </button>
                  <button
                    onClick={goToResults}
                    className="text-right text-[16px] transition-colors"
                    style={{ backgroundColor: 'transparent', color: '#fff' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#FF0000'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#fff'}
                    title="View results"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
