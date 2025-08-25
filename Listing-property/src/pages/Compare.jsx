
import { useLocalStorage } from "../hooks/useLocalStorage";
import { properties } from "../data/properties";
import PropertyCard from "../components/PropertyCard";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Compare() {
  const [compareList, setCompareList] = useLocalStorage("pf:compare", []);
  const [favorites, setFavorites] = useLocalStorage("pf:favorites", []);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const comparedProperties = properties.filter(p => compareList.includes(p.id));
  
  const toggleFavorite = (propertyId) => {
    setFavorites(prev =>
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const removeFromCompare = (propertyId) => {
    setCompareList(prev => prev.filter(id => id !== propertyId));
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all comparisons?")) {
      setCompareList([]);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Sign In Required</h2>
          <p className="text-gray-600 mb-6">Please sign in to compare properties.</p>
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

  if (comparedProperties.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">No Properties to Compare</h2>
          <p className="text-gray-600 mb-6">Add properties to compare from the listings page.</p>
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

  // Get all unique attributes across compared properties
  const allAttributes = new Set();
  comparedProperties.forEach(property => {
    if (property.amenities) {
      property.amenities.forEach(amenity => allAttributes.add(amenity));
    }
  });

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Compare Properties ({comparedProperties.length})</h1>
        <button
          onClick={clearAll}
          className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
        >
          Clear All
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="p-4 text-left min-w-[200px]">Attribute</th>
              {comparedProperties.map(property => (
                <th key={property.id} className="p-4 text-left min-w-[250px]">
                  <div className="relative">
                    <button 
                      onClick={() => removeFromCompare(property.id)}
                      className="absolute top-0 right-0 text-gray-500 hover:text-red-600"
                    >
                      ✕
                    </button>
                    <PropertyCard 
                      p={property} 
                      layout="list"
                      isFavorite={favorites.includes(property.id)}
                      isCompared={true}
                      onFavToggle={toggleFavorite}
                      onCompareToggle={removeFromCompare}
                      showAgent={false}
                    />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-4 font-medium">Price</td>
              {comparedProperties.map(property => (
                <td key={property.id} className="p-4">
                  {new Intl.NumberFormat('en-IN', {
                    style: 'currency',
                    currency: 'INR',
                    maximumFractionDigits: 0
                  }).format(property.price)}
                </td>
              ))}
            </tr>
            <tr className="border-b">
              <td className="p-4 font-medium">Type</td>
              {comparedProperties.map(property => (
                <td key={property.id} className="p-4">{property.type}</td>
              ))}
            </tr>
            <tr className="border-b">
              <td className="p-4 font-medium">Location</td>
              {comparedProperties.map(property => (
                <td key={property.id} className="p-4">{property.location}</td>
              ))}
            </tr>
            <tr className="border-b">
              <td className="p-4 font-medium">Beds</td>
              {comparedProperties.map(property => (
                <td key={property.id} className="p-4">{property.beds}</td>
              ))}
            </tr>
            <tr className="border-b">
              <td className="p-4 font-medium">Baths</td>
              {comparedProperties.map(property => (
                <td key={property.id} className="p-4">{property.baths}</td>
              ))}
            </tr>
            <tr className="border-b">
              <td className="p-4 font-medium">Area</td>
              {comparedProperties.map(property => (
                <td key={property.id} className="p-4">{property.area}</td>
              ))}
            </tr>
            {Array.from(allAttributes).map(attribute => (
              <tr key={attribute} className="border-b">
                <td className="p-4 font-medium">{attribute}</td>
                {comparedProperties.map(property => (
                  <td key={property.id} className="p-4">
                    {property.amenities && property.amenities.includes(attribute) ? '✓' : '✗'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}