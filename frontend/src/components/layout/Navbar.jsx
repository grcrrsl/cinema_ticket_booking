import { Link } from "react-router-dom";
import { FaTicketAlt } from "react-icons/fa";

function Navbar() {
  return (
    <nav
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      bg-black/70
      backdrop-blur-md
      border-b
      border-gray-800
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        flex
        justify-between
        items-center
        px-8
        py-5
        "
      >
        <Link
          to="/"
          className="
          flex
          items-center
          gap-3
          text-red-600
          text-3xl
          font-extrabold
          "
        >
          <FaTicketAlt />
          CineBook
        </Link>

        <div
          className="
          flex
          items-center
          gap-10
          text-white
          font-medium
          "
        >
          <Link to="/" className="hover:text-red-500 transition">
            Home
          </Link>

          <Link to="/movies" className="hover:text-red-500 transition">
            Movies
          </Link>

          <Link to="/my-bookings" className="hover:text-red-500 transition">
            My Bookings
          </Link>

          <Link to="/login" className="hover:text-red-500 transition">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
