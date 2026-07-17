import movies from "../../data/movies";
import MovieCard from "../movie/MovieCard";
import { FaVideo } from "react-icons/fa";

function ComingSoon() {
  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="flex items-center gap-3 text-4xl font-bold text-white mb-12">
          <FaVideo className="text-red-500" />
          <span>Coming Soon</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ComingSoon;
