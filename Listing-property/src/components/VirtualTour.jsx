import { useState } from 'react';
import VirtualStaging from './VirtualStaging';

export default function VirtualTour({ tour, property }) {
  const [isLoading, setIsLoading] = useState(true);
  const [active, setActive] = useState(false);

  if (!tour?.url) return null;

  const renderTourContent = () => {
    switch (tour.type) {
      case 'matterport':
        return (
          <>
            {/* Optional: Virtual staging preview */}
            {property?.mainImage && (
              <div className="mb-6">
                <VirtualStaging
                  originalImage={property.mainImage}
                  propertyType={property.type}
                  currentProperty={property}
                  recommendations={property.recommendations || []}
                />
              </div>
            )}

            {/* Loading overlay */}
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            )}

            <iframe
              src={tour.url}
              title="3D Virtual Tour"
              className="w-full h-full"
              frameBorder="0"
              allow="xr-spatial-tracking; fullscreen"
              allowFullScreen
              onLoad={() => setIsLoading(false)}
            />
          </>
        );

      case 'iframe':
        return (
          <iframe
            src={tour.url}
            title="Virtual Tour"
            className="w-full h-full"
            frameBorder="0"
            allowFullScreen
          />
        );

      case 'video':
        return (
          <video
            controls
            className="w-full h-full"
            poster={tour.thumbnail}
          >
            <source src={tour.url} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        );

      default:
        return (
          <p className="p-4 text-gray-500">
            Virtual tour format not supported.
          </p>
        );
    }
  };

  // Preview mode
  if (!active) {
    return (
      <div
        className="relative h-64 bg-gray-100 rounded-xl cursor-pointer overflow-hidden"
        onClick={() => setActive(true)}
      >
        <img
          src={tour.thumbnail || property?.mainImage}
          alt="Virtual tour preview"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-white text-center">
            <div className="text-2xl mb-2">🏠</div>
            <div className="font-semibold">Interactive Virtual Tour</div>
            <div className="text-sm mt-1">Click to explore</div>
          </div>
        </div>
      </div>
    );
  }

  // Active mode
  return (
    <div className="relative h-96 md:h-[500px] rounded-xl overflow-hidden bg-gray-100">
      <button
        onClick={() => setActive(false)}
        className="absolute top-3 right-3 z-10 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors"
        aria-label="Close virtual tour"
      >
        ✕
      </button>
      {renderTourContent()}
    </div>
  );
}
