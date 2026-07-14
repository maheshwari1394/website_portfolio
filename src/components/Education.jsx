const Education = () => {
  return (
    <section
      id="education"
      className="min-h-screen px-8 py-20"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-20">
          Education
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* 10TH */}

          <div
            className="
            bg-white/5
            backdrop-blur-lg
            border
            border-white/10
            rounded-3xl
            p-8
            hover:-translate-y-3
            duration-300
            "
          >
            <span
              className="
              px-4
              py-2
              bg-[#5B3A29]
              rounded-full
              text-sm
              "
            >
              2019 - 2020
            </span>

            <h3 className="text-2xl font-bold mt-6 text-[#CBB08F]">
              SSC / 10th
            </h3>

            <p className="mt-4 text-gray-300">
              Podar International School,
              Chinchwad
            </p>

            <p className="mt-3">
              Board : CBSE
            </p>

            <p className="mt-3">
              Percentage : 87%
            </p>
          </div>

          {/* 12TH */}

          <div
            className="
            bg-white/5
            backdrop-blur-lg
            border
            border-white/10
            rounded-3xl
            p-8
            hover:-translate-y-3
            duration-300
            "
          >
            <span
              className="
              px-4
              py-2
              bg-[#5B3A29]
              rounded-full
              text-sm
              "
            >
              2020 - 2022
            </span>

            <h3 className="text-2xl font-bold mt-6 text-[#CBB08F]">
              HSC / 12th
            </h3>

            <p className="mt-4 text-gray-300">
              Pratibha Junior College
            </p>

            <p className="mt-3">
              Branch : Bifocal Computer Science
            </p>
            <p className="mt-3">
              Percentage : 83%
            </p>

            
          </div>

          {/* ENGINEERING */}

          <div
            className="
            bg-white/5
            backdrop-blur-lg
            border
            border-white/10
            rounded-3xl
            p-8
            hover:-translate-y-3
            duration-300
            "
          >
            <span
              className="
              px-4
              py-2
              bg-[#5B3A29]
              rounded-full
              text-sm
              "
            >
              2022 - 2026
            </span>

            <h3 className="text-2xl font-bold mt-6 text-[#CBB08F]">
              B.E Engineering
            </h3>
            <p className="mt-3">
              Pimpri Chinchwad College of Engineering and Research, Ravet
            </p>

            <p className="mt-3">
              Savitribai Phule Pune University
            </p>

            <p className="mt-4 text-gray-300">
               Branch: ENTC
            </p>

        

            <p className="mt-3 font-semibold text-[#CBB08F]">
              CGPA : 9.05
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;