import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LazyImage from "./LazyImage";
import { useState } from "react";

export default function PropertyCard({
  p = {},
  layout = "grid",
  isFavorite,
  isCompared,
  onFavToggle,
  onCompareToggle,
  showAgent = false
}) {
  const { isAuthenticated } = useAuth();
  const [showCompareTooltip, setShowCompareTooltip] = useState(false);

  // Default safe values
  const id = p.id || Math.random().toString(36).substr(2, 9);
  const title = p.title || "Property";
  const location = p.location || "Unknown";
  const beds = p.beds || 0;
  const baths = p.baths || 0;
  const area = p.area || "N/A";
  const price = p.price || 0;
  const images = p.images?.length ? p.images : p.image ? [p.image] : ["/placeholder.jpg"];
  const amenities = Array.isArray(p.amenities) ? p.amenities : [];
  const agentName = p.agent?.name || "";

  const rupee = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      alert("Please sign in to save favorites");
      return;
    }
    onFavToggle?.(id);
  };

  const handleCompareClick = (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      alert("Please sign in to compare properties");
      return;
    }
    const currentCompareList = JSON.parse(localStorage.getItem('pf:compare') || '[]');
    if (!isCompared && currentCompareList.length >= 4) {
      setShowCompareTooltip(true);
      setTimeout(() => setShowCompareTooltip(false), 3000);
      return;
    }
    onCompareToggle?.(id);
  };

  const AgentPreview = showAgent && agentName && (
    <div className="mt-3 pt-3 border-t border-gray-100">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-xs text-blue-700 font-medium">
          {agentName.charAt(0).toUpperCase()}
        </div>
        <span className="text-sm text-gray-600">Listed by {agentName}</span>
      </div>
    </div>
  );

  const CardBody = (
    <>
      <Link to={`/property/${id}`} className="block">
        <LazyImage
          src={images[0]}
          alt={title}
          className="rounded-lg h-48 w-full object-cover mb-3"
        />
      </Link>

      <h3 className="text-lg font-semibold">
        <Link to={`/property/${id}`} className="hover:underline">
          {title}
        </Link>
      </h3>

      <p className="text-gray-500">
        {location} • {beds} Bed • {baths} Bath • {area}
      </p>

      <p className="font-bold mt-2">{rupee.format(price)}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          onClick={handleCompareClick}
          className={`px-3 py-2 text-sm rounded-xl border hover:bg-gray-50 transition-colors ${
            isCompared
              ? "border-blue-600 text-blue-700 bg-blue-50"
              : "border-gray-300 text-gray-700 hover:border-blue-400"
          }`}
        >
          {isCompared ? "✓ Compared" : "Compare"}
        </button>

        {showCompareTooltip && (
          <div className="absolute -top-12 left-0 bg-gray-800 text-white text-xs px-3 py-2 rounded-lg shadow-lg z-10">
            Maximum 4 properties can be compared at once
            <div className="absolute bottom-0 left-4 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-800"></div>
          </div>
        )}

        <button
          onClick={handleFavoriteClick}
          className={`px-3 py-2 text-sm rounded-xl transition-colors ${
            isFavorite
              ? "bg-rose-600 text-white hover:bg-rose-700"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {isFavorite ? (
            <span className="flex items-center gap-1">
              <span>♥</span> Saved
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <span>❤</span> Save
            </span>
          )}
        </button>
      </div>

      <div className="mt-2 flex flex-wrap gap-1">
        {amenities.slice(0, 3).map((amenity, index) => (
          <span
            key={index}
            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
          >
            {amenity}
          </span>
        ))}
        {amenities.length > 3 && (
          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
            +{amenities.length - 3} more
          </span>
        )}
      </div>

      {/* ✅ View Details Button */}
      <div className="mt-4">
        <Link
          to={`/property/${id}`}
          className="block text-center px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
        >
          View Details
        </Link>
      </div>

      {AgentPreview}
    </>
  );

  if (layout === "list") {
    return (
      <div className="bg-white p-4 rounded-2xl shadow-card hover:shadow-lg transition flex gap-4">
        <Link to={`/property/${id}`} className="flex-shrink-0">
          <LazyImage
            src={images[0]}
            alt={title}
            className="rounded-lg h-32 w-48 object-cover"
          />
        </Link>
        <div className="flex-1">{CardBody}</div>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-2xl shadow-card hover:shadow-lg transition group">
      {CardBody}
    </div>
  );
}
