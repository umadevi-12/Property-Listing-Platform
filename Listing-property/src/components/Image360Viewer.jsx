import { useState } from "react";

export default function Image360Viewer({ images = [] }) {
  const [current, setCurrent] = useState(0);

  if (!images.length) return null;

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  return (
    <div className="relative w-full max-w-3xl mx-auto mt-4">
      <img
        src={images[current]}
        alt={`360 view ${current + 1}`}
        className="w-full h-80 object-cover rounded-xl"
      />
      {/* Left Arrow */}
      <button
        onClick={prev}
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-2 hover:bg-opacity-90 transition"
      >
        ◀️
      </button>
      {/* Right Arrow */}
      <button
        onClick={next}
        className="absolute top-1/2 right-2 -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-2 hover:bg-opacity-90 transition"
      >
        ▶️
      </button>
      {/* Counter */}
      <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
        {current + 1}/{images.length}
      </div>
    </div>
  );
}
