import { useDispatch } from "react-redux";
import { addMovie } from "../utils/discriptionSlice";

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();

  if (!movie?.imageSet?.verticalPoster?.w720) return null;

  //clicking the movie and saved it in store via addMovie(movie)
  const handleClick = () => {
    dispatch(addMovie(movie));
    // console.log("movie clicked ", movie);
  };
  return (
    <>
      <div
        className="w-[140px] md:w-[180px] flex-shrink-0"
        onClick={handleClick}
      >
        <img
          src={movie?.imageSet?.verticalPoster?.w720}
          alt="Movie Poster"
          className="w-full h-[210px] md:h-[270px] object-cover rounded-md hover:scale-110 transition-transform duration-300 ease-in-out cursor-pointer"
        />
      </div>
    </>
  );
};

export default MovieCard;
