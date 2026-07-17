import { FaStar, FaClock, FaFilm } from "react-icons/fa";

function MovieInfo({ movie }) {
  return (
    <div className="space-y-5">
      <h1 className="text-5xl font-bold text-white">{movie.title}</h1>

      <div className="flex flex-wrap gap-6 text-gray-300">
        <span className="flex items-center gap-2">
          <FaStar className="text-yellow-400" />
          {movie.rating}
        </span>

        <span className="flex items-center gap-2">
          <FaFilm />
          {movie.genre}
        </span>

        <span className="flex items-center gap-2">
          <FaClock />
          {movie.duration}
        </span>
      </div>

      <p className="text-gray-400 leading-8">{movie.description}</p>

      <div className="flex gap-4 mt-8">
        <a
          href={movie.trailer}
          target="_blank"
          rel="noreferrer"
          className="
          bg-gray-800
          hover:bg-gray-700
          px-6
          py-3
          rounded-lg
          text-white
          "
        >
          ▶ Watch Trailer
        </a>
      </div>
    </div>
  );
}

export default MovieInfo;
    