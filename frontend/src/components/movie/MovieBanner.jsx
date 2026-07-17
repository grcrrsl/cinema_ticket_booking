function MovieBanner({ movie }) {
  return (
    <img
      src={movie.poster}
      alt={movie.title}
      className="
      w-full
      h-[500px]
      object-cover
      rounded-xl
      shadow-lg
      "
    />
  );
}

export default MovieBanner;
