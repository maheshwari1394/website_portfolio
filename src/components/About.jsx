import profile from "../assets/profile.png";
import resume from "../assets/Resume_Maheshwari_Patil.pdf";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center px-8 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">

        <h2 className="text-5xl font-bold text-center mb-16">
          About Me
        </h2>

        <div
          className="
          bg-white/5
          backdrop-blur-lg
          border
          border-white/10
          rounded-3xl
          p-10
          "
        >
          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* LEFT SIDE PHOTO */}

            <div className="flex justify-center">

              <div className="relative group">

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

                <img
                  src={profile}
                  alt="Maheshwari Patil"
                  className="
                  relative
                  w-[350px]
                  h-[450px]
                  object-cover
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

            {/* RIGHT SIDE INFO */}

            <div>

              <h3 className="text-3xl font-semibold mb-8 text-[#CBB08F]">
                Personal Information
              </h3>

              <div className="space-y-5 text-lg">

                <p>
                  <span className="font-semibold text-[#CBB08F]">
                    Name :
                  </span>{" "}
                  Maheshwari Patil
                </p>

                <p>
                  <span className="font-semibold text-[#CBB08F]">
                    Birthday :
                  </span>{" "}
                  13 September 2004
                </p>

                <p>
                  <span className="font-semibold text-[#CBB08F]">
                    Location :
                  </span>{" "}
                  Pune, Maharashtra
                </p>

                <p>
                  <span className="font-semibold text-[#CBB08F]">
                    Email :
                  </span>{" "}
                  maheshwaripatil1394@gmail.com
                </p>

                <p>
                  <span className="font-semibold text-[#CBB08F]">
                    Phone :
                  </span>{" "}
                  +91 7058075139
                </p>

                <p>
                  <span className="font-semibold text-[#CBB08F]">
                    Degree :
                  </span>{" "}
                  BE Electronics & Telecommunication Engineering
                </p>

                <p>
                  <span className="font-semibold text-[#CBB08F]">
                    CGPA :
                  </span>{" "}
                  9.05
                </p>

                <p>
                  <span className="font-semibold text-[#CBB08F]">
                    College :
                  </span>{" "}
                  PCCOE&R, Ravet
                </p>

              </div>

              <a
                href={resume}
                download="Maheshwari_Patil_Resume.pdf"
                className="
                inline-block
                mt-10
                px-8
                py-4
                rounded-full
                bg-[#5B3A29]
                hover:bg-[#CBB08F]
                hover:text-black
                duration-300
                font-medium
                "
              >
             Download Resume
              </a>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;