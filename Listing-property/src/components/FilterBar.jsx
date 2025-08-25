import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

const TYPES = ["Apartment", "House", "Villa", "Penthouse", "Studio", "Office"];
const AMENITIES = ["Pool","Garden","Parking","Gym","Security","Air Conditioning","Pet Friendly","Terrace"];

export default function FilterBar({ value, onChange }) {
  const [local, setLocal] = useState(
    value ?? { query: "", minPrice: 0, maxPrice: 50000000, types: [], minBeds: 0, amenities: [] }
  );
  const { isAuthenticated } = useAuth();

  // debounce instant apply
  useEffect(() => {
    const t = setTimeout(() => onChange?.(local), 250);
    return () => clearTimeout(t);
  }, [local, onChange]);

  const toggle = (arr, item) => (arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item]);

  const displayTypes = useMemo(
    () => (local.types.length ? local.types.join(", ") : "All types"),
    [local.types]
  );
  const displayAmenities = useMemo(
    () => (local.amenities.length ? local.amenities.join(", ") : "Any amenities"),
    [local.amenities]
  );

  const reset = () =>
    setLocal({ query: "", minPrice: 0, maxPrice: 50000000, types: [], minBeds: 0, amenities: [] });

  const saveSearch = () => {
    if (!isAuthenticated) {
      alert('Please sign in to save searches');
      return;
    }

    const searchName = prompt('Name this search:');
    if (!searchName) return;
    
    const savedSearches = JSON.parse(localStorage.getItem('pf:savedSearches') || '[]');
    const newSearch = {
      name: searchName,
      ...local,
      timestamp: new Date().toISOString()
    };
    
    const updatedSearches = [newSearch, ...savedSearches].slice(0, 10);
    localStorage.setItem('pf:savedSearches', JSON.stringify(updatedSearches));
    
    alert('Search saved successfully!');
  };

  return (
    <motion.div
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white p-4 rounded-2xl shadow-card mb-4"
      role="search"
      aria-label="Property filters"
    >
      <div className="grid gap-3 md:grid-cols-6 items-end">
        <div className="md:col-span-2">
          <label className="text-sm text-gray-600">Search</label>
          <input
            value={local.query}
            onChange={e => setLocal({ ...local, query: e.target.value })}
            placeholder="City, neighborhood, keyword"
            className="w-full mt-1 rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Min Price (₹)</label>
          <input
            type="number"
            value={local.minPrice}
            onChange={e => setLocal({ ...local, minPrice: Number(e.target.value || 0) })}
            className="w-full mt-1 rounded-xl border px-3 py-2"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Max Price (₹)</label>
          <input
            type="number"
            value={local.maxPrice}
            onChange={e => setLocal({ ...local, maxPrice: Number(e.target.value || 0) })}
            className="w-full mt-1 rounded-xl border px-3 py-2"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Property Type</label>
          <details className="relative group">
            <summary className="mt-1 list-none cursor-pointer rounded-xl border px-3 py-2 select-none">
              {displayTypes}
            </summary>
            <div className="absolute z-20 mt-1 w-64 rounded-xl border bg-white p-2 shadow-xl">
              {TYPES.map(t => (
                <label key={t} className="flex items-center gap-2 px-2 py-1">
                  <input
                    type="checkbox"
                    checked={local.types.includes(t)}
                    onChange={() => setLocal({ ...local, types: toggle(local.types, t) })}
                  />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </details>
        </div>

        <div>
          <label className="text-sm text-gray-600">Min Beds</label>
          <input
            type="number"
            min={0}
            value={local.minBeds}
            onChange={e => setLocal({ ...local, minBeds: Number(e.target.value || 0) })}
            className="w-full mt-1 rounded-xl border px-3 py-2"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">Amenities</label>
          <details className="relative group">
            <summary className="mt-1 list-none cursor-pointer rounded-xl border px-3 py-2 select-none">
              {displayAmenities}
            </summary>
            <div className="absolute z-20 mt-1 w-[18rem] rounded-xl border bg-white p-2 shadow-xl max-h-56 overflow-auto">
              {AMENITIES.map(a => (
                <label key={a} className="flex items-center gap-2 px-2 py-1">
                  <input
                    type="checkbox"
                    checked={local.amenities.includes(a)}
                    onChange={() => setLocal({ ...local, amenities: toggle(local.amenities, a) })}
                  />
                  <span>{a}</span>
                </label>
              ))}
            </div>
          </details>
        </div>
      </div>

      <div className="mt-3 flex gap-3">
        <button
          onClick={saveSearch}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white"
          type="button"
        >
          Save Search
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 rounded-xl border hover:bg-gray-50"
          type="button"
          aria-label="Reset filters"
        >
          Reset
        </button>
        <span className="text-sm text-gray-500 self-center">
          Filters apply automatically as you change them.
        </span>
      </div>
    </motion.div>
  );
}