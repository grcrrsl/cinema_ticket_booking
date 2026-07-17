import { useState } from "react";
import { toast } from "react-toastify";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import CustomerForm from "../components/checkout/CustomerForm";
import BookingDetails from "../components/checkout/BookingDetails";
import PaymentMethod from "../components/checkout/PaymentMethod";
import OrderSummary from "../components/checkout/OrderSummary";

function Checkout() {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
  });

  function handleConfirmBooking() {
    toast.success("Booking confirmed successfully!");
  }

  return (
    <div className="bg-gray-950 min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-32">
        <h1 className="text-5xl font-bold text-white mb-12">Checkout</h1>

        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-8">
            <CustomerForm customer={customer} setCustomer={setCustomer} />

            <BookingDetails />

            <PaymentMethod />
          </div>

          <OrderSummary onConfirm={handleConfirmBooking} />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Checkout;
