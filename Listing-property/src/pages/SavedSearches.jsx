
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SavedSearches() {
  const [savedSearches, setSavedSearches] = useLocalStorage("pf:savedSearches", []);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const applySearch = (search) => {
    // Convert saved search to filter format
    const filters = {
      query: search.query || "",
      minPrice: search.minPrice || 0,
      maxPrice: search.maxPrice || 50000000,
      types: search.types || [],
      minBeds: search.minBeds || 0,
      amenities: search.amenities || []
    };
    
    navigate("/listings", { state: { appliedFilters: filters } });
  };

  const deleteSearch = (index) => {
    setSavedSearches(prev => prev.filter((_, i) => i !== index));
  };

  const clearAllSearches = () => {
    if (window.confirm("Are you sure you want to delete all saved searches?")) {
      setSavedSearches([]);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Sign In Required</h2>
          <p className="text-gray-600 mb-6">Please sign in to view your saved searches.</p>
          <button 
            onClick={() => navigate('/listings')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Browse Properties
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Saved Searches</h1>
        {savedSearches.length > 0 && (
          <button
            onClick={clearAllSearches}
            className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
          >
            Clear All
          </button>
        )}
      </div>
      
      {savedSearches.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-card">
          <div className="text-4xl mb-4">🔍</div>
          <h2 className="text-xl font-semibold mb-2">No saved searches yet</h2>
          <p className="text-gray-600 mb-6">Save your frequent searches to access them quickly.</p>
          <button 
            onClick={() => navigate('/listings')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Browse Properties
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {savedSearches.map((search, index) => (
            <div key={index} className="bg-white p-4 rounded-2xl shadow-card">
              <h3 className="font-semibold mb-2">{search.name || "Unnamed Search"}</h3>
              <p className="text-sm text-gray-600 mb-3">
                {search.query && `Keywords: ${search.query}, `}
                {search.minPrice > 0 && `Min Price: ₹${search.minPrice.toLocaleString()}, `}
                {search.maxPrice < 50000000 && `Max Price: ₹${search.maxPrice.toLocaleString()}, `}
                {search.types.length > 0 && `Types: ${search.types.join(", ")}, `}
                {search.minBeds > 0 && `Min Beds: ${search.minBeds}`}
              </p>
              <p className="text-xs text-gray-400 mb-3">
                Saved on {new Date(search.timestamp).toLocaleDateString()}
              </p>
              <div className="flex gap-2">
                <button 
                  onClick={() => applySearch(search)}
                  className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
                >
                  Apply Search
                </button>
                <button 
                  onClick={() => deleteSearch(index)}
                  className="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}