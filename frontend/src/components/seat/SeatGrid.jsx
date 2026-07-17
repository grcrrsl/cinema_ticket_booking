import seats from "../../data/seats";
import Seat from "./Seat";

function SeatGrid({ selectedSeats, reservedSeats, toggleSeat }) {
  return (
    <div>
      <div className="bg-gray-300 h-4 rounded-full mb-10 text-center text-black font-bold">
        SCREEN
      </div>

      <div className="grid grid-cols-8 gap-4">
        {seats.map((seat) => (
          <Seat
            key={seat}
            seat={seat}
            selectedSeats={selectedSeats}
            reservedSeats={reservedSeats}
            toggleSeat={toggleSeat}
          />
        ))}
      </div>
    </div>
  );
}

export default SeatGrid;
