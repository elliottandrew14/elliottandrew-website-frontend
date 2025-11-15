'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Creation } from '@/lib/types';
import { getCreation, getConnections, getPrintsByCreation } from '@/lib/api';

export default function WorkInfoPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [creation, setCreation] = useState<Creation | null>(null);
  const [connectedWorks, setConnectedWorks] = useState<Creation[]>([]);
  const [prints, setPrints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      const creationResponse = await getCreation(id);
      if (creationResponse.success && creationResponse.data) {
        setCreation(creationResponse.data);

        // Fetch connected works if they exist
        if (creationResponse.data.outgoing_connections &&
            creationResponse.data.outgoing_connections.length > 0) {
          const connectionsResponse = await getConnections(id);
          if (connectionsResponse.success && connectionsResponse.data) {
            setConnectedWorks(connectionsResponse.data);
          }
        }

        // Fetch prints for this creation
        const printsResponse = await getPrintsByCreation(id);
        if (printsResponse.success && printsResponse.data) {
          setPrints(printsResponse.data);
        }
      } else {
        setError(creationResponse.error || 'Creation not found');
      }

      setLoading(false);
    }

    if (id) {
      fetchData();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[11px] text-[#666]">Loading...</p>
      </div>
    );
  }

  if (error || !creation) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-[11px] text-[#FF0000] mb-4">{error || 'Not found'}</p>
          <button
            onClick={() => router.back()}
            className="text-[11px] text-black hover:text-[#FF0000]"
          >
            ← Back
          </button>
        </div>
      </div>
    );
  }

  // Helper to build location strings
  const buildLocation = (city?: string | null, state?: string | null, country?: string | null) => {
    return [city, state, country].filter(Boolean).join(', ') || null;
  };

  const createdLocation = buildLocation(creation.city, creation.state, creation.country);
  const capturedLocation = buildLocation(
    creation.city_captured,
    creation.state_captured,
    creation.country_captured
  );

  // Build medium/format/context line
  const mediumParts = [
    creation.year,
    ...(creation.medium || []),
    creation.format,
    creation.context
  ].filter(Boolean);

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

      {/* Content - centered, left-aligned list */}
      <div className="flex justify-center items-center min-h-screen px-10 py-20">
        <div className="max-w-[600px] w-full text-[11px] space-y-6">

          {/* Entity ID */}
          <div>
            <p className="font-mono text-[10px] text-[#666]">{creation.entity_id}</p>
          </div>

          {/* Title */}
          {creation.title && (
            <div>
              <p className="text-[14px]">{creation.title}</p>
            </div>
          )}

          {/* Medium/Format/Context line */}
          {mediumParts.length > 0 && (
            <div>
              <p className="text-black">{mediumParts.join(' • ')}</p>
            </div>
          )}

          {/* Duration / Size */}
          {(creation.duration || creation.size) && (
            <div className="text-[#999]">
              {creation.duration && <p>{creation.duration}</p>}
              {creation.size && <p>{creation.size}</p>}
            </div>
          )}

          {/* Date with month/day */}
          {creation.date_created_month && (
            <div>
              <p className="text-[#999]">
                {String(creation.date_created_month).padStart(2, '0')}
                {creation.date_created_day && `/${String(creation.date_created_day).padStart(2, '0')}`}
                /{creation.year}
              </p>
            </div>
          )}

          {/* Locations */}
          {(createdLocation || capturedLocation) && (
            <div className="space-y-1">
              {createdLocation && (
                <p className="text-black">Created in {createdLocation}</p>
              )}
              {capturedLocation && capturedLocation !== createdLocation && (
                <p className="text-black">Captured in {capturedLocation}</p>
              )}
            </div>
          )}

          {/* Tags (clickable) */}
          {creation.tags && creation.tags.length > 0 && (
            <div>
              <p className="text-black">
                {creation.tags.map((tag, idx) => (
                  <span key={idx}>
                    <Link
                      href={`/results?tag=${encodeURIComponent(tag)}`}
                      className="hover:text-[#FF0000] transition-colors"
                    >
                      {tag}
                    </Link>
                    {idx < creation.tags.length - 1 && ' • '}
                  </span>
                ))}
              </p>
            </div>
          )}

          {/* Connections */}
          {connectedWorks && connectedWorks.length > 0 && (
            <div>
              <Link
                href={`/results?${connectedWorks.map(w => `entity_id=${w.entity_id}`).join('&')}`}
                className="text-black hover:text-[#FF0000] transition-colors"
              >
                {connectedWorks.length} connected work{connectedWorks.length > 1 ? 's' : ''} →
              </Link>
            </div>
          )}

          {/* Materials */}
          {creation.materials && creation.materials.length > 0 && (
            <div>
              <p className="text-[#999]">{creation.materials.join(', ')}</p>
            </div>
          )}

          {/* External Project Link */}
          {creation.external_url && (
            <div className="pt-6">
              <a
                href={creation.external_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 text-[11px] uppercase tracking-wide border border-black text-black hover:bg-black hover:text-white transition-colors"
              >
                View Full Project →
              </a>
            </div>
          )}

          {/* Description */}
          {creation.description && (
            <div className="pt-4">
              <p className="text-black leading-relaxed">{creation.description}</p>
            </div>
          )}

          {/* Notes */}
          {creation.notes && (
            <div className="pt-2">
              <p className="text-[#666] leading-relaxed whitespace-pre-wrap">{creation.notes}</p>
            </div>
          )}

          {/* Divider before prints/documentation section */}
          {(prints.length > 0 || (connectedWorks.length > 0 && prints.length === 0)) && (
            <div className="pt-12 pb-6">
              <div className="border-t border-[#ddd]"></div>
            </div>
          )}

          {/* Prints Section (if prints available) */}
          {prints.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-[11px] uppercase tracking-wide text-[#666]">Available Prints</h2>

              {prints.map((print) => (
                <Link
                  key={print.print_id}
                  href={`/prints?entity_id=${creation.entity_id}`}
                  className="block space-y-1 hover:opacity-80 transition-opacity"
                >
                  <p className="font-mono text-[10px] text-[#666]">{print.print_id}</p>
                  <p className="text-black">
                    {print.size_inches} {print.medium && `• ${print.medium}`}
                  </p>
                  {print.edition_number && print.edition_total && (
                    <p className="text-[#999]">Edition {print.edition_number}/{print.edition_total}</p>
                  )}
                  <p className="text-black">
                    {getStatusLabel(print.status)}
                    {print.price > 0 && ` • $${print.price}`}
                  </p>
                </Link>
              ))}

              <div className="pt-4">
                <Link
                  href="/contact"
                  className="inline-block px-6 py-2 text-[11px] uppercase tracking-wide border border-black text-black hover:bg-black hover:text-white transition-colors"
                >
                  Inquire about prints
                </Link>
              </div>
            </div>
          )}

          {/* Documentation Section (if no prints but has connected works) */}
          {prints.length === 0 && connectedWorks.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-[11px] uppercase tracking-wide text-[#666]">Documentation</h2>

              {connectedWorks.map((work) => (
                <Link
                  key={work.entity_id}
                  href={`/work/${work.entity_id}`}
                  className="block space-y-1 hover:opacity-80 transition-opacity"
                >
                  <p className="font-mono text-[10px] text-[#666]">{work.entity_id}</p>
                  {work.title && (
                    <p className="text-black">{work.title}</p>
                  )}
                  {work.medium && work.medium.length > 0 && (
                    <p className="text-[#999]">{work.medium.join(', ')}</p>
                  )}
                  {work.year && (
                    <p className="text-[#999]">{work.year}</p>
                  )}
                </Link>
              ))}

              <div className="pt-4">
                <Link
                  href={`/results?${connectedWorks.map(w => `entity_id=${w.entity_id}`).join('&')}`}
                  className="text-black hover:text-[#FF0000] transition-colors"
                >
                  View all documentation →
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
