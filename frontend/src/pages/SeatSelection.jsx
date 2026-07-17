import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { toast } from "react-toastify";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import SeatGrid from "../components/seat/SeatGrid";
import SeatLegend from "../components/seat/SeatLegend";
import BookingSummary from "../components/seat/BookingSummary";


import seats from "../data/seats";

function SeatSelection() {
  const reservedSeats = ["A2", "B5", "C4", "D7"];

  const [selectedSeats, setSelectedSeats] = useState([]);

  const MAX_SEATS = 8;

  const availableSeats =
    seats.length - reservedSeats.length - selectedSeats.length;

  function toggleSeat(seat) {
    // Prevent selecting reserved seats
    if (reservedSeats.includes(seat)) {
      return;
    }

    // Remove selected seat
    if (selectedSeats.includes(seat)) {
      setSelectedSeats((prev) => prev.filter((s) => s !== seat));
      return;
    }

    // Limit maximum seat selection
    if (!selectedSeats.includes(seat) && selectedSeats.length >= 8) {
      toast.warning("You can only select up to 8 seats.");
      return;
    }

    // Add new seat
    setSelectedSeats((prev) => [...prev, seat]);
  }

  return (
    <div className="bg-gray-950 min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-32">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 mb-8 text-red-500 hover:text-red-400 transition font-medium"
        >
          <FaArrowLeft />
          Back to Home
        </Link>

        <h1 className="text-5xl font-bold text-white mb-4">Select Your Seat</h1>

        <p className="text-gray-400 mb-10">
          Available Seats:{" "}
          <span className="text-red-500 font-semibold">{availableSeats}</span>
        </p>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <SeatGrid
              selectedSeats={selectedSeats}
              reservedSeats={reservedSeats}
              toggleSeat={toggleSeat}
            />

            <SeatLegend />
          </div>

          <BookingSummary
            selectedSeats={selectedSeats}
            availableSeats={availableSeats}
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default SeatSelection;
