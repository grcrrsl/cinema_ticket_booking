function CustomerForm({ customer, setCustomer }) {
  function handleChange(e) {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <div className="bg-gray-900 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-6">
        Customer Information
      </h2>

      <div className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={customer.name}
          onChange={handleChange}
          className="w-full bg-gray-800 rounded-lg p-3 text-white"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={customer.email}
          onChange={handleChange}
          className="w-full bg-gray-800 rounded-lg p-3 text-white"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={customer.phone}
          onChange={handleChange}
          className="w-full bg-gray-800 rounded-lg p-3 text-white"
        />
      </div>
    </div>
  );
}

export default CustomerForm;
