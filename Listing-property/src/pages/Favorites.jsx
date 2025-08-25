
import { useLocalStorage } from "../hooks/useLocalStorage";
import { properties } from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function Favorites() {
  const [favorites, setFavorites] = useLocalStorage("pf:favorites", []);
  const [compareList, setCompareList] = useLocalStorage("pf:compare", []);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [view, setView] = useState("grid");
  
  const favoriteProperties = properties.filter(p => favorites.includes(p.id));
  
  const toggleCompare = (propertyId) => {
    setCompareList(prev =>
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId].slice(0, 4) // Limit to 4 properties
    );
  };

  const removeFromFavorites = (propertyId) => {
    setFavorites(prev => prev.filter(id => id !== propertyId));
  };

  const clearAllFavorites = () => {
    if (window.confirm("Are you sure you want to remove all favorites?")) {
      setFavorites([]);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Sign In Required</h2>
          <p className="text-gray-600 mb-6">Please sign in to view your favorite properties.</p>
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
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Favorites ({favoriteProperties.length})</h1>
        
        <div className="flex gap-3">
          {favoriteProperties.length > 0 && (
            <>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setView("grid")}
                  className={`px-3 py-2 rounded-lg border ${view === "grid" ? "bg-gray-900 text-white" : "hover:bg-gray-50"}`}
                >
                  Grid View
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`px-3 py-2 rounded-lg border ${view === "list" ? "bg-gray-900 text-white" : "hover:bg-gray-50"}`}
                >
                  List View
                </button>
              </div>
              
              {compareList.length > 0 && (
                <Link
                  to="/compare"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Compare ({compareList.length})
                </Link>
              )}
              
              <button
                onClick={clearAllFavorites}
                className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
              >
                Clear All
              </button>
            </>
          )}
        </div>
      </div>
      
      {favoriteProperties.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-card">
          <div className="text-4xl mb-4">❤️</div>
          <h2 className="text-xl font-semibold mb-2">No favorites yet</h2>
          <p className="text-gray-600 mb-6">Start saving properties to your favorites list.</p>
          <button 
            onClick={() => navigate('/listings')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Browse Properties
          </button>
        </div>
      ) : (
        <>
          <div className={`grid gap-6 ${view === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
            {favoriteProperties.map(p => (
              <PropertyCard 
                key={p.id} 
                p={p} 
                layout={view}
                isFavorite={true}
                isCompared={compareList.includes(p.id)}
                onFavToggle={removeFromFavorites}
                onCompareToggle={toggleCompare}
              />
            ))}
          </div>
          
          <div className="mt-8 bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Your Favorites Summary</h3>
            <p>
              You have {favoriteProperties.length} propert{favoriteProperties.length === 1 ? 'y' : 'ies'} saved. 
              The average price is ₹{
                Math.round(favoriteProperties.reduce((sum, p) => sum + p.price, 0) / favoriteProperties.length)
                  .toLocaleString('en-IN')
              }.
            </p>
            {compareList.length > 1 && (
              <p className="mt-2">
                <Link to="/compare" className="text-blue-600 hover:underline">
                  Compare {compareList.length} properties
                </Link>
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}