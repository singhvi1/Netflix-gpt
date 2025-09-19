// ShimmerSuggestion.jsx
const ShimmerSuggestion = () => {
  return (
    <div className="p-4 bg-black opacity-70    text-white">
      <h2 className="text-lg font-bold mb-4 animate-pulse">Loading suggestions...</h2>
      <div className="flex flex-wrap gap-4 justify-center ">
        {Array(16).fill("").map((_, i) => (
          <div
            key={i}
            className="w-40 h-60  bg-gray-600 rounded-lg animate-pulse"
          ></div>
        ))}
      </div>
    </div>
  );
};

export default ShimmerSuggestion;
