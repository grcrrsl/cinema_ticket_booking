import { motion } from "framer-motion";
import PrimaryButton from "../ui/PrimaryButton";

function Hero() {
  return (
    <section
      className="
      relative
      h-screen
      flex
      items-center
      justify-center
      overflow-hidden
      "
    >
      {/* Background */}

      <div
        className="
        absolute
        inset-0
        bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2000')]
        bg-cover
        bg-center
        "
      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/75" />

      {/* Content */}

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="
        relative
        z-10
        text-center
        max-w-4xl
        px-6
        "
      >
        <span
          className="
          uppercase
          tracking-[6px]
          text-red-500
          font-semibold
          "
        >
          Welcome to CineBook
        </span>

        <h1
          className="
          mt-6
          text-5xl
          md:text-7xl
          font-extrabold
          text-white
          leading-tight
          "
        >
          Experience Movies
          <br />
          Like Never Before
        </h1>

        <p
          className="
          mt-6
          text-gray-300
          text-lg
          md:text-xl
          "
        >
          Book tickets instantly, choose your favorite seats, and enjoy the
          latest blockbuster movies with an easy and secure online booking
          experience.
        </p>

        <div
          className="
          mt-10
          flex
          flex-col
          sm:flex-row
          justify-center
          gap-5
          "
        >
          <PrimaryButton text="Book Now" />

          <PrimaryButton text="Browse Movies" variant="secondary" />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
