import { Link } from "react-router-dom";

function TicketActions() {
  function printTicket() {
    window.print();
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 mt-8">
      <button
        onClick={printTicket}
        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg"
      >
        Print Ticket
      </button>

      <Link
        to="/"
        className="flex-1 text-center bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg"
      >
        Return Home
      </Link>
    </div>
  );
}

export default TicketActions;
