import { useParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import MovieBanner from "../components/movie/MovieBanner";
import MovieInfo from "../components/movie/MovieInfo";
import ShowtimeSelector from "../components/movie/ShowtimeSelector";
import SimilarMovies from "../components/movie/SimilarMovies";

import movies from "../data/movies";

function MovieDetails() {
  const { id } = useParams();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return <h1 className="text-white text-center mt-20">Movie not found</h1>;
  }

  return (
    <div className="bg-gray-950 min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-32">
        <MovieBanner movie={movie} />

        <div className="mt-12">
          <MovieInfo movie={movie} />

          <ShowtimeSelector movie={movie} />

          <SimilarMovies currentMovie={movie} />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default MovieDetails;
