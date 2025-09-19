import { useDispatch, useSelector } from "react-redux";
import MovieList from "./MovieList";
import ShimmerSuggestion from "../utils/ShimmerSuggestion";
import { clearMovie } from "../utils/discriptionSlice";
import MovieDescription from "./MovieDescription";
const GptMovieSuggestion = () => {
  const { movieNames, movieResults, loading } = useSelector(
    (store) => store.gpt
  );
  const { movie, showDiscription } = useSelector((store) => store.discription);
  // console.log(movieResults);
  const dispatch=useDispatch()

  if (loading) {
    return <ShimmerSuggestion />; // only show while fetching
  }
  if (!movieNames || movieResults.length === 0) {
    return null; // nothing shown initially
  }

  return (
    <>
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
      <div className="relative w-full">
        <div className="absolute inset-0 bg-black opacity-90 z-0 "></div>
        <div className="relative z-10 p-4 mt-4">
          {movieNames.map((movieName, index) => (
            <MovieList
              title={movieName}
              movies={movieResults[index]}
              key={index}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default GptMovieSuggestion;
