import {
  FaMapSigns,
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen px-8 py-20 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full">

        {/* HEADING */}

        <div className="text-center mb-20">

          <h2 className="text-6xl font-bold relative z-10">
            Contact 
          </h2>

        </div>

        {/* CONTACT CARDS */}

        <div className="grid md:grid-cols-4 gap-8">

          {/* ADDRESS */}

          <div className="text-center">

            <div
              className="
              w-32
              h-32
              mx-auto
              rounded-full
              bg-white/5
              border
              border-white/10
              flex
              items-center
              justify-center
              mb-8
              hover:bg-[#5B3A29]
              duration-300
              "
            >
              <FaMapSigns
                size={40}
                className="text-[#CBB08F]"
              />
            </div>

            <h3 className="font-bold text-2xl mb-6">
              ADDRESS
            </h3>

            <p className="text-gray-400 leading-8">
              Pune,
              Maharashtra,
              India
            </p>

          </div>

          {/* PHONE */}

          <div className="text-center">

            <div
              className="
              w-32
              h-32
              mx-auto
              rounded-full
              bg-white/5
              border
              border-white/10
              flex
              items-center
              justify-center
              mb-8
              hover:bg-[#5B3A29]
              duration-300
              "
            >
              <FaPhoneAlt
                size={35}
                className="text-[#CBB08F]"
              />
            </div>

            <h3 className="font-bold text-2xl mb-6">
              CONTACT NUMBER
            </h3>

            <a
              href="tel:+917058075139"
              className="
              text-gray-400
              hover:text-[#CBB08F]
              duration-300
              "
            >
              +91 7058075139
            </a>

          </div>

          {/* EMAIL */}

          <div className="text-center">

            <div
              className="
              w-32
              h-32
              mx-auto
              rounded-full
              bg-white/5
              border
              border-white/10
              flex
              items-center
              justify-center
              mb-8
              hover:bg-[#5B3A29]
              duration-300
              "
            >
              <FaEnvelope
                size={35}
                className="text-[#CBB08F]"
              />
            </div>

            <h3 className="font-bold text-2xl mb-6">
              EMAIL ADDRESS
            </h3>

            <a
              href="mailto:maheshwaripatil1394@gmail.com"
              className="
              text-gray-400
              hover:text-[#CBB08F]
              duration-300
              break-all
              "
            >
              maheshwaripatil1394@gmail.com
            </a>

          </div>

          {/* LINKEDIN */}

          <div className="text-center">

            <div
              className="
              w-32
              h-32
              mx-auto
              rounded-full
              bg-white/5
              border
              border-white/10
              flex
              items-center
              justify-center
              mb-8
              hover:bg-[#5B3A29]
              duration-300
              "
            >
              <FaLinkedin
                size={35}
                className="text-[#CBB08F]"
              />
            </div>

            <h3 className="font-bold text-2xl mb-6">
              LINKEDIN
            </h3>

            <a
              href="https://www.linkedin.com/in/maheshwari-patil-a99726252"
              target="_blank"
              rel="noopener noreferrer"
              className="
              text-gray-400
              hover:text-[#CBB08F]
              duration-300
              "
            >
              View Profile
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;