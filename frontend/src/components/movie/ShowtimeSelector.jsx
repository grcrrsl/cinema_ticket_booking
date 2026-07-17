import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function ShowtimeSelector({ movie }) {
  const [selected, setSelected] = useState("");

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold text-white mb-6">
        Available Showtimes
      </h2>

      <div className="flex flex-wrap gap-4">
        {movie.showtimes.map((time) => (
          <button
            key={time}
            onClick={() => setSelected(time)}
            className={`
              px-6
              py-3
              rounded-lg
              transition
              ${
                selected === time
                  ? "bg-red-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }
            `}
          >
            {time}
          </button>
        ))}
      </div>

      <Link
        to={selected ? "/seat-selection" : "#"}
        onClick={(e) => {
          if (!selected) {
            e.preventDefault();
            toast.error("Please select a showtime first.");
          }
        }}
        className={`
    inline-block
    mt-8
    px-8
    py-4
    rounded-lg
    font-semibold
    transition
    ${
      selected
        ? "bg-red-600 hover:bg-red-700 text-white"
        : "bg-gray-600 text-gray-300"
    }
  `}
      >
        🎟 Book Ticket
      </Link>
    </div>
  );
}

export default ShowtimeSelector;
