'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Creation } from '@/lib/types';
import { getCreation } from '@/lib/api';

export default function WorkDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [creation, setCreation] = useState<Creation | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      const creationResponse = await getCreation(id);
      if (creationResponse.success && creationResponse.data) {
        setCreation(creationResponse.data);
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

  // Get all media (images and videos)
  const allMedia = [
    ...(creation.images || []),
    ...(creation.videos || [])
  ];

  const hasMultipleImages = allMedia.length > 1;
  const currentMedia = allMedia[currentImageIndex];

  const handlePrevious = () => {
    setCurrentImageIndex((prev) => (prev > 0 ? prev - 1 : allMedia.length - 1));
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev < allMedia.length - 1 ? prev + 1 : 0));
  };

  // Check if current media is a video
  const isVideo = currentMedia && (
    currentMedia.endsWith('.mp4') ||
    currentMedia.endsWith('.mov') ||
    currentMedia.endsWith('.avi') ||
    currentMedia.endsWith('.webm')
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Back arrow top-left */}
      <div className="absolute top-6 left-6 z-10">
        <button
          onClick={() => router.back()}
          className="text-[24px] text-black hover:text-[#FF0000] transition-colors"
        >
          ←
        </button>
      </div>

      {/* Centered image area - 20% margins on each side (60% width) */}
      <div className="flex-1 flex items-center justify-center" style={{ paddingLeft: '20vw', paddingRight: '20vw' }}>
        <div className="relative w-full">
          {currentMedia ? (
            isVideo ? (
              <video
                src={`http://localhost:3001/api/media?path=${encodeURIComponent(currentMedia)}`}
                controls
                className="w-full max-h-[70vh] object-contain"
              />
            ) : (
              <img
                src={`http://localhost:3001/api/media?path=${encodeURIComponent(currentMedia)}`}
                alt={creation.title || creation.entity_id}
                className="w-full max-h-[70vh] object-contain"
              />
            )
          ) : (
            <div className="w-[600px] h-[400px] bg-[#f5f5f5] flex items-center justify-center mx-auto">
              <p className="text-[11px] text-[#666]">No media available</p>
            </div>
          )}

          {/* Info arrow top-right - flush with image edge */}
          <div className="absolute top-0 right-0">
            <Link
              href={`/work/${id}/info`}
              className="text-[16px] text-black hover:text-[#FF0000] transition-colors"
            >
              →
            </Link>
          </div>

          {/* Navigation arrows - below bottom right */}
          {hasMultipleImages && (
            <div className="absolute flex items-center gap-4" style={{ bottom: '-30px', right: '-8px' }}>
              <button
                onClick={handlePrevious}
                className="text-[24px] text-black hover:text-[#FF0000] transition-colors"
                aria-label="Previous image"
                style={{ padding: 0, margin: 0, lineHeight: 1, border: 'none', background: 'none', cursor: 'pointer' }}
              >
                &lt;
              </button>
              <button
                onClick={handleNext}
                className="text-[24px] text-black hover:text-[#FF0000] transition-colors"
                aria-label="Next image"
                style={{ padding: 0, margin: 0, lineHeight: 1, border: 'none', background: 'none', cursor: 'pointer' }}
              >
                &gt;
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
