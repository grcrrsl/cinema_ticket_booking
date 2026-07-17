import { FaStar, FaClock } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        className="bg-gray-900 rounded-xl overflow-hidden shadow-lg cursor-pointer"
      >
        <img
          src={movie.poster}
          alt={movie.title}
          onError={(e) => {
            e.target.src = "/images/no-image.png";
          }}
          className="w-full h-96 object-cover"
        />

        <div className="p-5">
          <h3 className="text-white text-xl font-bold">{movie.title}</h3>

          <p className="text-gray-400 mt-1">{movie.genre}</p>

          <div className="flex justify-between mt-4 text-gray-300 text-sm">
            <span className="flex items-center gap-2">
              <FaStar className="text-yellow-400" />
              {movie.rating}
            </span>

            <span className="flex items-center gap-2">
              <FaClock />
              {movie.duration}
            </span>
          </div>

          <button
            className="w-full mt-5 bg-red-600 hover:bg-red-700 transition py-3 rounded-lg text-white font-semibold"
            onClick={(e) => e.preventDefault()}
          >
            Book Now
          </button>
        </div>
      </motion.div>
    </Link>
  );
}

export default MovieCard;
