import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import TicketCard from "../components/ticket/TicketCard";
import TicketDetails from "../components/ticket/TicketDetails";
import QRPlaceholder from "../components/ticket/QRPlaceholder";
import TicketActions from "../components/ticket/TicketActions";

function Ticket() {
  return (
    <div className="bg-gray-950 min-h-screen">
      <Navbar />

      <div className="max-w-3xl mx-auto px-6 py-32">
        <TicketCard>
          <TicketDetails />

          <QRPlaceholder />
        </TicketCard>

        <TicketActions />
      </div>

      <Footer />
    </div>
  );
}

export default Ticket;
