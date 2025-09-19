import { useDispatch } from "react-redux";
import { clearMovie } from "../utils/discriptionSlice";
import {
  PlayIcon,
  PlusIcon,
  HandThumbUpIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";

const MovieDescription = ({ movie }) => {
  const dispatch = useDispatch();
  // console.log(movie);
  // Safely get the backdrop image URL with a fallback
  const backdropUrl = movie?.imageSet?.horizontalBackdrop?.w1080 || "";
  const runtimeHours = Math.floor(movie.runtime / 60);
  const runtimeMinutes = movie.runtime % 60;

  return (
    // Main overlay with a blurred, dark background. Closes when you click outside the modal.
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4"
      onClick={() => dispatch(clearMovie())}
    >
      {/* Modal content container */}
      <div
        className="bg-[#181818] rounded-lg shadow-2xl overflow-hidden w-full max-w-4xl max-h-[90vh] overflow-y-auto relative animate-fade-in"
        onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside
      >
        {/* Close Button */}
        <button
          onClick={() => dispatch(clearMovie())}
          className="absolute top-4 right-4 z-20 bg-zinc-800 rounded-full p-2 hover:bg-zinc-700 transition-colors"
          aria-label="Close"
        >
          <XMarkIcon className="h-6 w-6 text-white" />
        </button>

        {/* Header with background image and movie title */}
        <div className="relative">
          <img
            src={backdropUrl}
            alt={`Backdrop for ${movie.title}`}
            className="w-full h-auto object-cover"
          />
          {/* Gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/70 to-transparent"></div>

          <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white">
            <h1 className="text-4xl md:text-6xl font-black mb-4">
              {movie.title}
            </h1>
            <div className="flex items-center space-x-4">
              <button className="flex items-center justify-center px-6 py-2 bg-white text-black font-bold rounded hover:bg-gray-200 transition">
                <PlayIcon className="h-6 w-6 mr-2" /> Play
              </button>
              <button className="border-2 border-gray-400 rounded-full p-2 hover:border-white transition">
                <PlusIcon className="h-6 w-6" />
              </button>
              <button className="border-2 border-gray-400 rounded-full p-2 hover:border-white transition">
                <HandThumbUpIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Main details section */}
        <div className="p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            {/* Left column: Overview and Where to Watch */}
            <div className="md:col-span-2">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-gray-300">
                <span className="text-green-400 font-semibold">
                  {movie.rating}% Match
                </span>
                <span>{movie.releaseYear}</span>
                <span>
                  {runtimeHours}h {runtimeMinutes}m
                </span>
                <span className="border border-gray-400 px-1 text-xs">HD</span>
              </div>
              <p className="text-base leading-relaxed">{movie.overview}</p>

              {/* Streaming Options */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold mb-4">Where to Watch</h3>
                <div className="flex flex-wrap gap-4">
                  {movie.streamingOptions?.in?.map((option, index) => (
                    <a
                      key={`${option.service.id}-${index}`}
                      href={option.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 bg-zinc-800 p-3 rounded-lg hover:bg-zinc-700 transition-transform hover:scale-105"
                    >
                      <img
                        src={option.service.imageSet.lightThemeImage}
                        alt={option.service.name}
                        className="h-8 w-auto object-contain"
                      />
                      <div>
                        <p className="text-sm text-gray-400 capitalize">
                          {`${option.type} on`}
                        </p>
                        <p className="font-semibold">{option.service.name}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column: Cast, Genres, Director */}
            <div className="text-sm space-y-3">
              <p>
                <span className="text-gray-400">Cast: </span>
                {movie.cast.slice(0, 5).join(", ")}
                {movie.cast.length > 5 ? ", more" : ""}
              </p>
              <p>
                <span className="text-gray-400">Genres: </span>
                {movie.genres.map((g) => g.name).join(", ")}
              </p>
              <p>
                <span className="text-gray-400">Director: </span>
                {movie.directors.join(", ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDescription;
