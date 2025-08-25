
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function Profile() {
  const { currentUser, updateProfile } = useAuth();
  const [savedSearches, setSavedSearches] = useLocalStorage("pf:savedSearches", []);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    notifications: true,
    preferences: {
      propertyTypes: [],
      minPrice: 0,
      maxPrice: 50000000,
      minBeds: 1,
      locations: [],
      alerts: true
    }
  });
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("profile");

  // Initialize form data when currentUser changes
  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({
        ...prev,
        name: currentUser.name || "",
        email: currentUser.email || "",
        phone: currentUser.phone || "",
        notifications: currentUser.notifications ?? true,
        preferences: currentUser.preferences || prev.preferences
      }));
    }
  }, [currentUser]);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      await updateProfile(formData);
      setMessage("Profile updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage("Error updating profile: " + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePreferenceChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: value
      }
    }));
  };

  const deleteSearch = (index) => {
    const updatedSearches = savedSearches.filter((_, i) => i !== index);
    setSavedSearches(updatedSearches);
    setMessage("Search deleted successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const clearAllSearches = () => {
    if (window.confirm("Are you sure you want to delete all saved searches?")) {
      setSavedSearches([]);
      setMessage("All searches deleted successfully!");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const PropertyTypes = ["Apartment", "House", "Villa", "Penthouse", "Studio", "Office"];
  const Cities = ["Bengaluru", "Hyderabad", "Pune", "Mumbai", "Chennai"];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
      
      {/* Tabs */}
      <div className="flex border-b mb-6">
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-4 py-2 font-medium ${activeTab === "profile" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"}`}
        >
          Profile Info
        </button>
        <button
          onClick={() => setActiveTab("preferences")}
          className={`px-4 py-2 font-medium ${activeTab === "preferences" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"}`}
        >
          Preferences
        </button>
        <button
          onClick={() => setActiveTab("searches")}
          className={`px-4 py-2 font-medium ${activeTab === "searches" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"}`}
        >
          Saved Searches ({savedSearches.length})
        </button>
      </div>
      
      {message && (
        <div className={`p-3 rounded-lg mb-4 ${
          message.includes("Error") ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
        }`}>
          {message}
        </div>
      )}
      
      {activeTab === "profile" && (
        <form onSubmit={handleSave} className="bg-white p-6 rounded-2xl shadow-card">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-3 border rounded-lg bg-gray-100 cursor-not-allowed"
                disabled
              />
              <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="+91 1234567890"
              />
            </div>
            
            <div className="flex items-center gap-2 mt-6">
              <input
                type="checkbox"
                checked={formData.notifications}
                onChange={(e) => setFormData({...formData, notifications: e.target.checked})}
                className="rounded focus:ring-blue-500"
                id="notifications"
              />
              <label htmlFor="notifications" className="text-sm">
                Receive email notifications
              </label>
            </div>
          </div>
          
          <button
            type="submit"
            disabled={isSaving}
            className="mt-6 bg-blue-600 text-white py-2 px-6 rounded-lg disabled:opacity-50 hover:bg-blue-700 transition-colors"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      )}
      
      {activeTab === "preferences" && (
        <div className="bg-white p-6 rounded-2xl shadow-card">
          <h2 className="text-xl font-semibold mb-4">Search Preferences</h2>
          <p className="text-gray-600 mb-6">We'll use these preferences to show you more relevant property recommendations.</p>
          
          <div className="grid gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Preferred Property Types</label>
              <div className="flex flex-wrap gap-2">
                {PropertyTypes.map(type => (
                  <label key={type} className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
                    <input
                      type="checkbox"
                      checked={formData.preferences.propertyTypes.includes(type)}
                      onChange={(e) => {
                        const newTypes = e.target.checked
                          ? [...formData.preferences.propertyTypes, type]
                          : formData.preferences.propertyTypes.filter(t => t !== type);
                        handlePreferenceChange("propertyTypes", newTypes);
                      }}
                      className="rounded"
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium mb-1">Minimum Price (₹)</label>
                <input
                  type="number"
                  value={formData.preferences.minPrice}
                  onChange={(e) => handlePreferenceChange("minPrice", Number(e.target.value))}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Maximum Price (₹)</label>
                <input
                  type="number"
                  value={formData.preferences.maxPrice}
                  onChange={(e) => handlePreferenceChange("maxPrice", Number(e.target.value))}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Minimum Bedrooms</label>
              <select
                value={formData.preferences.minBeds}
                onChange={(e) => handlePreferenceChange("minBeds", Number(e.target.value))}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num}+ bedrooms</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Preferred Locations</label>
              <div className="flex flex-wrap gap-2">
                {Cities.map(city => (
                  <label key={city} className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
                    <input
                      type="checkbox"
                      checked={formData.preferences.locations.includes(city)}
                      onChange={(e) => {
                        const newLocations = e.target.checked
                          ? [...formData.preferences.locations, city]
                          : formData.preferences.locations.filter(l => l !== city);
                        handlePreferenceChange("locations", newLocations);
                      }}
                      className="rounded"
                    />
                    <span>{city}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.preferences.alerts}
                onChange={(e) => handlePreferenceChange("alerts", e.target.checked)}
                className="rounded focus:ring-blue-500"
                id="alerts"
              />
              <label htmlFor="alerts" className="text-sm">
                Send me alerts when new properties match my preferences
              </label>
            </div>
          </div>
          
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="mt-6 bg-blue-600 text-white py-2 px-6 rounded-lg disabled:opacity-50 hover:bg-blue-700 transition-colors"
          >
            {isSaving ? "Saving..." : "Save Preferences"}
          </button>
        </div>
      )}
      
      {activeTab === "searches" && (
        <div className="bg-white p-6 rounded-2xl shadow-card">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Saved Searches</h2>
            {savedSearches.length > 0 && (
              <button
                onClick={clearAllSearches}
                className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200"
              >
                Clear All
              </button>
            )}
          </div>
          
          {savedSearches.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">You haven't saved any searches yet.</p>
              <p className="text-sm text-gray-400 mt-2">Your saved searches will appear here.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {savedSearches.map((search, index) => (
                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{search.name || "Unnamed Search"}</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {search.query && `Keywords: ${search.query}, `}
                        {search.minPrice > 0 && `Min Price: ₹${search.minPrice.toLocaleString()}, `}
                        {search.maxPrice < 50000000 && `Max Price: ₹${search.maxPrice.toLocaleString()}, `}
                        {search.types.length > 0 && `Types: ${search.types.join(", ")}, `}
                        {search.minBeds > 0 && `Min Beds: ${search.minBeds}`}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        Saved on {new Date(search.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteSearch(index)}
                      className="text-red-500 hover:text-red-700"
                      aria-label="Delete search"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => {
                        // Navigate to listings with these filters
                        window.location.href = `/listings?filter=${encodeURIComponent(JSON.stringify(search))}`;
                      }}
                      className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
                    >
                      Apply Search
                    </button>
                    <button
                      onClick={() => {
                        // Implement edit functionality
                        const newName = prompt("Edit search name:", search.name);
                        if (newName) {
                          const updatedSearches = [...savedSearches];
                          updatedSearches[index].name = newName;
                          setSavedSearches(updatedSearches);
                        }
                      }}
                      className="px-3 py-1 border rounded-lg text-sm hover:bg-gray-100"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}