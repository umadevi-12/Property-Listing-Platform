export default function SortAndViewBar({ sortBy, onSort, view, onView, displayMode, onDisplayMode }) {
  return (
    <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-600" htmlFor="sort">Sort</label>
        <select
          id="sort"
          className="rounded-xl border px-3 py-2"
          value={sortBy}
          onChange={e => onSort(e.target.value)}
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="beds-desc">Beds: Most first</option>
        </select>
      </div>

      <div className="flex items-center gap-4">
        {/* Display Mode Toggle */}
        {onDisplayMode && (
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">View:</label>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => onDisplayMode("infinite")}
                className={`px-3 py-1 text-sm rounded-md ${
                  displayMode === "infinite" ? "bg-white shadow-sm" : "text-gray-600"
                }`}
              >
                Infinite
              </button>
              <button
                onClick={() => onDisplayMode("pagination")}
                className={`px-3 py-1 text-sm rounded-md ${
                  displayMode === "pagination" ? "bg-white shadow-sm" : "text-gray-600"
                }`}
              >
                Pages
              </button>
            </div>
          </div>
        )}

        {/* View Toggle */}
        <div className="flex items-center gap-2">
          {["grid", "list", "map"].map(v => (
            <button
              key={v}
              onClick={() => onView(v)}
              className={`px-3 py-2 rounded-xl border ${view===v ? "bg-gray-900 text-white" : "hover:bg-gray-50"}`}
              aria-pressed={view===v}
            >
              {v[0].toUpperCase()+v.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}