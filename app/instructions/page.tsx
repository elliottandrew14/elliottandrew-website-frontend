'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function InstructionsPage() {
  const router = useRouter();
  const [expandedSections, setExpandedSections] = useState({
    structure: false,
    filtering: false,
    viewing: false,
    work: false,
    prints: false
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev]
    }));
  };

  return (
    <div className="min-h-screen">
      {/* Back arrow top-left */}
      <div className="absolute top-6 left-6 z-10">
        <button
          onClick={() => router.back()}
          className="text-[24px] text-black hover:text-[#FF0000] transition-colors"
        >
          ←
        </button>
      </div>

      {/* Content */}
      <div className="flex justify-center items-start min-h-screen px-10 py-20">
        <div className="w-full max-w-[800px] space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-[16px] uppercase tracking-wide mb-2">How to Use</h1>
            <p className="text-[11px] text-[#666]">A guide to navigating Elliott Andrew's creative archive</p>
          </div>

          {/* Website Structure */}
          <section className="border-b border-[#f0f0f0]">
            <button
              onClick={() => toggleSection('structure')}
              className="w-full text-left py-4 hover:bg-[#fafafa] transition-colors flex justify-between items-center"
            >
              <h2 className="text-[12px] uppercase tracking-wide text-[#FF0000]">Website Structure</h2>
              <span className="text-[14px] text-[#FF0000]">{expandedSections.structure ? '−' : '+'}</span>
            </button>
            {expandedSections.structure && (
            <div className="text-[11px] text-[#666] space-y-3 leading-relaxed pb-6">
              <p>
                This website is a comprehensive archive of creative works, organized chronologically and by various
                attributes. The interface is designed to be minimal and intuitive, putting the focus on the work itself.
              </p>
              <p>
                Each work (called a "creation") is assigned a unique ID starting with "E-" followed by a number.
                Creations are classified as either objects (discrete physical or digital pieces) or
                arrangements (compositions or assemblages of elements).
              </p>
            </div>
            )}
          </section>

          {/* Filtering & Browsing */}
          <section className="border-b border-[#f0f0f0]">
            <button
              onClick={() => toggleSection('filtering')}
              className="w-full text-left py-4 hover:bg-[#fafafa] transition-colors flex justify-between items-center"
            >
              <h2 className="text-[12px] uppercase tracking-wide text-[#FF0000]">Filtering & Browsing</h2>
              <span className="text-[14px] text-[#FF0000]">{expandedSections.filtering ? '−' : '+'}</span>
            </button>
            {expandedSections.filtering && (
            <div className="text-[11px] text-[#666] space-y-4 pb-6">
              <div>
                <p className="mb-2">Filter Categories</p>
                <p>On the home page, you'll find six filter categories:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                  <li>Selections: Coming soon - curated collections</li>
                  <li>Year/Month/Day: Filter by creation date</li>
                  <li>Location: Filter by city, state, or country</li>
                  <li>Medium: Filter by material or medium (video, mixed, etc.)</li>
                  <li>Type: Filter by object or arrangement</li>
                  <li>Tags: Filter by descriptive tags</li>
                  <li>Connections: Filter by number of related works</li>
                </ul>
              </div>

              <div>
                <p className="mb-2">How to Filter</p>
                <ol className="list-decimal list-inside mt-2 space-y-2 ml-4">
                  <li>Click a category name to expand the filter options</li>
                  <li>Select one or multiple options - selected filters appear as red boxes at the top</li>
                  <li>Click the ⟳ icon to clear all filters</li>
                  <li>Click the → arrow to view results</li>
                </ol>
              </div>

              <div>
                <p className="mb-2">Removing Filters</p>
                <p>
                  Once applied, filters appear as red boxes above the categories.
                  Click the × on any box to remove that specific filter.
                </p>
              </div>
            </div>
            )}
          </section>

          {/* Viewing Modes */}
          <section className="border-b border-[#f0f0f0]">
            <button
              onClick={() => toggleSection('viewing')}
              className="w-full text-left py-4 hover:bg-[#fafafa] transition-colors flex justify-between items-center"
            >
              <h2 className="text-[12px] uppercase tracking-wide text-[#FF0000]">Viewing Modes</h2>
              <span className="text-[14px] text-[#FF0000]">{expandedSections.viewing ? '−' : '+'}</span>
            </button>
            {expandedSections.viewing && (
            <div className="text-[11px] text-[#666] space-y-3 pb-6">
              <p>Results can be displayed in five different ways:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Grid: Thumbnail grid view (default, currently active)</li>
                <li>Slideshow: Coming soon</li>
                <li>Timeline: Coming soon</li>
                <li>Graph: Coming soon - visual connection map</li>
                <li>Map: Coming soon - geographic visualization</li>
              </ul>
            </div>
            )}
          </section>

          {/* Individual Work Pages */}
          <section className="border-b border-[#f0f0f0]">
            <button
              onClick={() => toggleSection('work')}
              className="w-full text-left py-4 hover:bg-[#fafafa] transition-colors flex justify-between items-center"
            >
              <h2 className="text-[12px] uppercase tracking-wide text-[#FF0000]">Individual Work Pages</h2>
              <span className="text-[14px] text-[#FF0000]">{expandedSections.work ? '−' : '+'}</span>
            </button>
            {expandedSections.work && (
            <div className="text-[11px] text-[#666] space-y-4 pb-6">
              <div>
                <p className="mb-2">Main View</p>
                <p>
                  Click any work to view it in full. Images and videos are displayed centered.
                  Use the &lt; &gt; arrows in the bottom right to navigate between multiple media files.
                </p>
              </div>

              <div>
                <p className="mb-2">→ Info Arrow</p>
                <p>
                  Click the → arrow in the bottom right of any work to view detailed metadata including
                  identification, date, location, connections, tags, type, and print availability.
                </p>
              </div>

              <div>
                <p className="mb-2">← Back Arrow</p>
                <p>The ← arrow in the top left returns you to the previous page.</p>
              </div>
            </div>
            )}
          </section>

          {/* Prints */}
          <section className="border-b border-[#f0f0f0]">
            <button
              onClick={() => toggleSection('prints')}
              className="w-full text-left py-4 hover:bg-[#fafafa] transition-colors flex justify-between items-center"
            >
              <h2 className="text-[12px] uppercase tracking-wide text-[#FF0000]">Prints & Availability</h2>
              <span className="text-[14px] text-[#FF0000]">{expandedSections.prints ? '−' : '+'}</span>
            </button>
            {expandedSections.prints && (
            <div className="text-[11px] text-[#666] space-y-3 leading-relaxed pb-6">
              <p>
                Many works are available as prints. On each work's info page, you'll see the current status
                and size information. Click "ok" to inquire about purchasing prints or obtaining more details.
              </p>
            </div>
            )}
          </section>

          {/* Footer */}
          <div className="text-center pt-8 border-t border-[#f0f0f0]">
            <p className="text-[10px] text-[#999] mb-4">
              This archive is continuously updated as new works are created and documented.
            </p>
            <Link href="/" className="text-[11px] text-[#FF0000] hover:underline">
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
