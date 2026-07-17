function Seat({ seat, selectedSeats, reservedSeats, toggleSeat }) {
  const selected = selectedSeats.includes(seat);

  const reserved = reservedSeats.includes(seat);

  return (
    <button
      disabled={reserved}
      onClick={() => toggleSeat(seat)}
      className={`
      w-12
      h-12
      rounded-md
      font-semibold
      transition

      ${
        reserved
          ? "bg-gray-600 cursor-not-allowed"
          : selected
            ? "bg-red-600 text-white"
            : "bg-gray-900 text-white hover:bg-red-500"
      }
      `}
    >
      {seat}
    </button>
  );
}

export default Seat;
