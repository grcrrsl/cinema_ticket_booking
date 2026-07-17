import { FaFilm, FaChair, FaClock, FaCalendarAlt } from "react-icons/fa";

function TicketDetails() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-red-600 mb-8">CineBook Ticket</h2>

      <div className="space-y-4 text-gray-800">
        <p className="flex items-center gap-3">
          <FaFilm />
          <strong>Movie:</strong> Superman
        </p>

        <p className="flex items-center gap-3">
          <FaChair />
          <strong>Seats:</strong> A3, A4
        </p>

        <p className="flex items-center gap-3">
          <FaClock />
          <strong>Time:</strong> 7:30 PM
        </p>

        <p className="flex items-center gap-3">
          <FaCalendarAlt />
          <strong>Date:</strong> July 20, 2026
        </p>

        <p>
          <strong>Cinema:</strong> Cinema 1
        </p>

        <p>
          <strong>Payment:</strong> GCash
        </p>

        <p>
          <strong>Reference No:</strong> BK20260718001
        </p>
      </div>
    </div>
  );
}

export default TicketDetails;
