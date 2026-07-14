import hero from "../assets/my.png";
import resume from "../assets/Resume_Maheshwari_Patil.pdf";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-8"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}

        <div>

          <p className="text-[#CBB08F] text-xl mb-4">
            Hello, I'm
          </p>

          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            Maheshwari
            <br />
            Patil
          </h1>

          <h2 className="text-2xl mt-6 text-gray-300">
            AI Engineer | Software Developer
          </h2>

          <p className="mt-6 text-gray-400 max-w-lg leading-8">
            Building intelligent AI solutions,
            software systems, machine learning applications,
            and autonomous technologies.
          </p>


        </div>

        {/* RIGHT SIDE */}

        <div className="flex justify-center items-center">

          <div className="relative group">

            {/* Glow Background */}

            <div
              className="
              absolute
              inset-0
              bg-[#5B3A29]
              blur-3xl
              opacity-30
              rounded-3xl
              group-hover:opacity-50
              duration-500
              "
            />

            {/* Image */}

            <img
              src={hero}
              alt="Maheshwari Patil"
              className="
              relative
              max-w-[900px]
              max-h-[550px]
              w-full
              h-auto
              object-contain
              rounded-3xl
              border
              border-[#CBB08F]/30
              shadow-2xl
              hover:scale-105
              duration-500
              "
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;