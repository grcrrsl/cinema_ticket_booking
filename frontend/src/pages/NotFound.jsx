import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col justify-center items-center">
      <h1 className="text-7xl font-bold text-red-600">404</h1>

      <p className="text-gray-400 mt-4">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-8 bg-red-600 px-6 py-3 rounded-lg text-white hover:bg-red-700"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;
