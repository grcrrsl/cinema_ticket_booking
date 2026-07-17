import { useState } from "react";

function PaymentMethod() {
  const [payment, setPayment] = useState("GCash");

  return (
    <div className="bg-gray-900 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-6">Payment Method</h2>

      <div className="space-y-3 text-white">
        <label className="block">
          <input
            type="radio"
            value="GCash"
            checked={payment === "GCash"}
            onChange={(e) => setPayment(e.target.value)}
          />{" "}
          GCash
        </label>

        <label className="block">
          <input
            type="radio"
            value="Maya"
            checked={payment === "Maya"}
            onChange={(e) => setPayment(e.target.value)}
          />{" "}
          Maya
        </label>

        <label className="block">
          <input
            type="radio"
            value="Credit Card"
            checked={payment === "Credit Card"}
            onChange={(e) => setPayment(e.target.value)}
          />{" "}
          Credit Card
        </label>

        <label className="block">
          <input
            type="radio"
            value="Cash"
            checked={payment === "Cash"}
            onChange={(e) => setPayment(e.target.value)}
          />{" "}
          Cash at Counter
        </label>
      </div>
    </div>
  );
}

export default PaymentMethod;
