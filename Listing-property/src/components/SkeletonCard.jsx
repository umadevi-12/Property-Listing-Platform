export default function SkeletonCard() {
  return (
    <div className="animate-pulse bg-gray-100 p-4 rounded-2xl shadow-card">
      <div className="h-40 bg-gray-300 rounded-lg mb-4"></div>
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-1/2"></div>
    </div>
  )
}
