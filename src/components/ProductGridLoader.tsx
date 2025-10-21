export default function ProductGridLoader() {
  return (
    <div className="relative min-h-96" suppressHydrationWarning>
      <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-2"></div>
          <p className="text-sm text-gray-600">Loading products...</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 opacity-30">
        {Array.from({ length: 10 }).map((_, index) => (
          <div key={index} className="bg-gray-200 rounded-lg h-80 animate-pulse"></div>
        ))}
      </div>
    </div>
  );
}