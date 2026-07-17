import movies from "../../data/movies";
import MovieCard from "./MovieCard";

function SimilarMovies({ currentMovie }) {
  const similar = movies.filter(
    (movie) =>
      movie.genre === currentMovie.genre && movie.id !== currentMovie.id,
  );

  return (
    <section className="mt-20">
      <h2 className="text-3xl font-bold text-white mb-10">Similar Movies</h2>

      <div className="grid md:grid-cols-4 gap-8">
        {similar.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

export default SimilarMovies;
