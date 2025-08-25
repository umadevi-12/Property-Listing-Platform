
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { properties } from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import FilterBar from "../components/FilterBar";
import SortAndViewBar from "../components/SortAndViewBar";
import SkeletonCard from "../components/SkeletonCard";
import MapSearch from "../components/MapSearch";

// Custom hook for infinite scroll
const useInfiniteScroll = (loadMore, hasMore) => {
  const observer = useRef();
  
  const lastElementRef = useCallback(node => {
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMore();
      }
    });
    
    if (node) observer.current.observe(node);
  }, [loadMore, hasMore]);
  
  return lastElementRef;
};

const Listings = () => {
  const [filters, setFilters] = useState({
    query: "",
    minPrice: 0,
    maxPrice: 50000000,
    types: [],
    minBeds: 0,
    amenities: []
  });
  const [sortBy, setSortBy] = useState("newest");
  const [view, setView] = useState("grid");
  const [favorites, setFavorites] = useState([]);
  const [compare, setCompare] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [displayMode, setDisplayMode] = useState("infinite");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(9);
  const [allLoaded, setAllLoaded] = useState(false);
  const navigate = useNavigate();

  // Calculate responsive items per page
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(6);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(9);
      } else {
        setItemsPerPage(12);
      }
    };

    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('pf:favorites')) || [];
    setFavorites(savedFavorites);
  }, []);

  // Save favorites to localStorage when they change
  useEffect(() => {
    localStorage.setItem('pf:favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Reset to page 1 when filters or sort change
  useEffect(() => {
    setCurrentPage(1);
    setAllLoaded(false);
  }, [filters, sortBy]);

  // Toggle favorite
  const toggleFavorite = (propertyId) => {
    setFavorites((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  // Toggle compare
  const toggleCompare = (propertyId) => {
    setCompare((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId].slice(-4)
    );
  };

  // Apply Filters
  const filtered = properties.filter((property) => {
    const matchesSearch =
      filters.query === "" ||
      property.title.toLowerCase().includes(filters.query.toLowerCase()) ||
      property.location.toLowerCase().includes(filters.query.toLowerCase()) ||
      property.city.toLowerCase().includes(filters.query.toLowerCase());

    const matchesPrice =
      property.price >= filters.minPrice && property.price <= filters.maxPrice;

    const matchesType =
      filters.types.length === 0 || filters.types.includes(property.type);

    const matchesBeds =
      property.beds >= filters.minBeds;

    const matchesAmenities =
      filters.amenities.length === 0 ||
      filters.amenities.every(amenity => property.amenities?.includes(amenity));

    return matchesSearch && matchesPrice && matchesType && matchesBeds && matchesAmenities;
  });

  // Apply Sorting
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "beds-desc") return b.beds - a.beds;
    return new Date(b.dateAdded) - new Date(a.dateAdded);
  });

  // True infinite scroll implementation
  const loadMoreItems = useCallback(() => {
    if (displayMode === "infinite" && !allLoaded) {
      const nextPage = currentPage + 1;
      const startIndex = (nextPage - 1) * itemsPerPage;
      
      if (startIndex >= sorted.length) {
        setAllLoaded(true);
        return;
      }
      
      setCurrentPage(nextPage);
    }
  }, [currentPage, displayMode, itemsPerPage, sorted.length, allLoaded]);

  // Set up infinite scroll observer
  const lastElementRef = useInfiniteScroll(loadMoreItems, !allLoaded && displayMode === "infinite");

  // Pagination logic
  const totalPages = Math.ceil(sorted.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, sorted.length);
  const paginatedItems = sorted.slice(0, displayMode === "infinite" ? endIndex : endIndex);

  // Check if all items are loaded
  useEffect(() => {
    if (displayMode === "infinite" && endIndex >= sorted.length && sorted.length > 0) {
      setAllLoaded(true);
    }
  }, [displayMode, endIndex, sorted.length]);

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle property selection from map
  const handlePropertySelect = (property) => {
    navigate(`/property/${property.id}`);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Property Listings</h1>

      {/* Filter Bar */}
      <FilterBar value={filters} onChange={setFilters} />

      {/* Sort and View Options */}
      <SortAndViewBar 
        sortBy={sortBy} 
        onSort={setSortBy} 
        view={view} 
        onView={setView}
        displayMode={displayMode}
        onDisplayMode={setDisplayMode}
      />

      {/* Results Count */}
      <div className="mb-4 flex justify-between items-center">
        <div>
          <strong>{sorted.length}</strong> properties found
          {favorites.length > 0 && (
            <span className="ml-4">
              <strong>Favorites:</strong> {favorites.length}
            </span>
          )}
        </div>
        
        {compare.length > 0 && view !== "map" && (
          <button 
            onClick={() => navigate('/compare')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
          >
            Compare ({compare.length})
          </button>
        )}
      </div>

      {/* Compared Properties - hide in map view */}
      {compare.length > 0 && view !== "map" && (
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">Compared Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {compare.map((id) => {
              const property = properties.find((p) => p.id === id);
              if (!property) return null;
              return (
                <PropertyCard
                  key={property.id}
                  p={property}
                  isFavorite={favorites.includes(property.id)}
                  isCompared={true}
                  onFavToggle={toggleFavorite}
                  onCompareToggle={toggleCompare}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Property Listings */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(itemsPerPage)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : view === "map" ? (
        // Map View
        <div className="h-screen mt-4 rounded-xl overflow-hidden border">
          <MapSearch 
            filters={filters} 
            onPropertySelect={handlePropertySelect}
          />
        </div>
      ) : sorted.length === 0 ? (
        <p className="text-center py-8 text-gray-500">No properties found matching your criteria.</p>
      ) : (
        <>
          {/* Grid or List View */}
          <div className={`grid gap-6 ${view === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
            {paginatedItems.map((property, index) => {
              const isLastElement = index === paginatedItems.length - 1;
              
              return (
                <div 
                  key={property.id} 
                  ref={isLastElement && displayMode === "infinite" && !allLoaded ? lastElementRef : null}
                >
                  <PropertyCard
                    p={property}
                    layout={view}
                    isFavorite={favorites.includes(property.id)}
                    isCompared={compare.includes(property.id)}
                    onFavToggle={toggleFavorite}
                    onCompareToggle={toggleCompare}
                  />
                </div>
              );
            })}
          </div>

          {/* Infinite scroll status */}
          {displayMode === "infinite" && (
            <div className="mt-8 text-center">
              {allLoaded ? (
                <p className="text-gray-500">All properties loaded</p>
              ) : (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-2"></div>
                  <span>Loading more properties...</span>
                </div>
              )}
            </div>
          )}

          {/* Pagination Controls */}
          {displayMode === "pagination" && totalPages > 1 && (
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-600">
                Showing {startIndex + 1}-{Math.min(endIndex, sorted.length)} of {sorted.length} properties
              </div>
              
              <div className="flex items-center gap-2">
                {/* Previous Button */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  ←
                </button>

                {/* Page Numbers */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-10 h-10 rounded-lg border ${
                          currentPage === pageNum
                            ? "bg-blue-600 text-white border-blue-600"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <>
                      <span className="px-2">...</span>
                      <button
                        onClick={() => handlePageChange(totalPages)}
                        className="w-10 h-10 rounded-lg border hover:bg-gray-50"
                      >
                        {totalPages}
                      </button>
                    </>
                  )}
                </div>

                {/* Next Button */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  →
                </button>
              </div>

              {/* Items Per Page Selector */}
              <select
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                className="px-3 py-2 border rounded-lg"
              >
                <option value={6}>6 per page</option>
                <option value={9}>9 per page</option>
                <option value={12}>12 per page</option>
                <option value={24}>24 per page</option>
              </select>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Listings;