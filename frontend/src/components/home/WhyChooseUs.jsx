import {
  FaTicketAlt,
  FaChair,
  FaCreditCard,
  FaMobileAlt,
} from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaTicketAlt size={40} />,
      title: "Easy Booking",
      description: "Book movie tickets in just a few clicks.",
    },
    {
      icon: <FaChair size={40} />,
      title: "Choose Your Seat",
      description: "Select your preferred seats before checkout.",
    },
    {
      icon: <FaCreditCard size={40} />,
      title: "Secure Payment",
      description: "Fast and secure payment experience.",
    },
    {
      icon: <FaMobileAlt size={40} />,
      title: "Mobile Friendly",
      description: "Book tickets anytime using your phone.",
    },
  ];

  return (
    <section className="bg-gray-950 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-white text-center mb-16">
          Why Choose CineBook?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-xl p-8 text-center hover:scale-105 transition duration-300"
            >
              <div className="text-red-600 flex justify-center mb-5">
                {feature.icon}
              </div>

              <h3 className="text-white text-xl font-bold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
