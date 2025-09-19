import { clearMovie } from "../utils/discriptionSlice";
import MovieDescription from "./MovieDescription";
import MovieList from "./MovieList";
import { useDispatch, useSelector } from "react-redux";
const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);
  const { movie, showDiscription } = useSelector((store) => store.discription);
  const dispatch = useDispatch();

  return (
    movies && (
      <div className=" bg-black ">
        {/* Popup */}
        {showDiscription && movie && (
          <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex justify-center items-start overflow-y-auto">
            <div className="bg-gray-900 text-white rounded-lg max-w-4xl w-full p-6 relative mt-10">
              <button
                className="absolute top-4 right-4 text-white text-2xl"
                onClick={() => dispatch(clearMovie())}
              >
                ✖
              </button>
              <MovieDescription movie={movie} />
            </div>
          </div>
        )}
        <div className="-mt-40 pl-5 relative z-10">
          <MovieList
            title={"nowPlayingMovies"}
            movies={movies.nowPlayingMovies}
          />
          <MovieList title={"Popular"} movies={movies.popularMovies} />
          <MovieList title={"Horror"} movies={movies.HorrorMovies} />
          <MovieList title={"Sci-Fi"} movies={movies.SciFiMovies} />
          <MovieList title={"Animation"} movies={movies.AnimationMovies} />
        </div>
      </div>
    )
  );
};

export default SecondaryContainer;
