function BookingSummary({ selectedSeats }) {
  const ticketPrice = 300;

  const total = selectedSeats.length * ticketPrice;

  return (
    <div className="bg-gray-900 p-8 rounded-xl">
      <h2 className="text-2xl font-bold text-white mb-6">Booking Summary</h2>

      <p className="text-gray-300">Seats:</p>

      <p className="text-red-500 mb-5">
        {selectedSeats.length ? selectedSeats.join(", ") : "None"}
      </p>

      <p className="text-white">Tickets: {selectedSeats.length}</p>

      <p className="text-white mt-3">Total: ₱{total}</p>

      <button
        className="
        mt-8
        w-full
        bg-red-600
        hover:bg-red-700
        py-3
        rounded-lg
        text-white
        "
      >
        Continue to Checkout
      </button>
    </div>
  );
}

export default BookingSummary;
