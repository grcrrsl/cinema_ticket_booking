function BookingDetails() {
  return (
    <div className="bg-gray-900 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-6">Booking Details</h2>

      <div className="space-y-3 text-gray-300">
        <p>
          <strong>Movie:</strong> Superman
        </p>

        <p>
          <strong>Showtime:</strong> 7:30 PM
        </p>

        <p>
          <strong>Seats:</strong> A3, A4
        </p>

        <p>
          <strong>Cinema:</strong> Cinema 1
        </p>
      </div>
    </div>
  );
}

export default BookingDetails;