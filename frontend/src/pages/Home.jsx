import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import NowShowing from "../components/home/NowShowing";
import ComingSoon from "../components/home/ComingSoon";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <div className="bg-gray-950 min-h-screen">
      <Navbar />

      <Hero />

      <NowShowing />

      <ComingSoon />

      <WhyChooseUs />

      <Footer />
    </div>
  );
}

export default Home;
