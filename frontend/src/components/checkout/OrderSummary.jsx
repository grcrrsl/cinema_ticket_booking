function OrderSummary({ onConfirm }) {
  const total = 600;

  return (
    <div className="bg-gray-900 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

      <div className="space-y-3 text-gray-300">
        <p>Tickets: 2</p>

        <p>Price per Ticket: ₱300</p>

        <hr className="border-gray-700" />

        <p className="text-xl text-red-500 font-bold">Total: ₱{total}</p>
      </div>

      <button
        onClick={onConfirm}
        className="w-full mt-8 bg-red-600 hover:bg-red-700 rounded-lg py-3 text-white font-semibold transition"
      >
        Confirm Booking
      </button>
    </div>
  );
}

export default OrderSummary;
