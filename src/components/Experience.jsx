const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen px-8 py-20"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-20">
          Work Experience
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* TECH MAHINDRA */}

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
            <div className="flex justify-between items-center">

              <h3 className="text-3xl font-bold text-[#CBB08F]">
                Tech Mahindra
              </h3>

              <span className="text-sm bg-[#5B3A29] px-4 py-2 rounded-full">
                Jul 2025 - Jan 2026
              </span>

            </div>

            <p className="mt-6 text-xl font-semibold">
              AI Intern
            </p>

            <ul className="mt-6 space-y-3 text-gray-300">

              <li>
                • Developed Fraud Call Detection System
              </li>

              <li>
                • Worked on CNN & MobileNetV2 Models
              </li>

              <li>
                • Built Real-Time Audio Processing Pipeline
              </li>

              <li>
                • Generated Audio Spectrograms for AI Inference
              </li>

              <li>
                • Integrated REST APIs with Flask Backend
              </li>

              <li>
                • Developed Client–Server Architecture
              </li>

              <li>
                • Used TensorFlow, Keras & Flask
              </li>

            </ul>

          </div>

          {/* SETOO SOLUTIONS */}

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
            <div className="flex justify-between items-center">

              <h3 className="text-3xl font-bold text-[#CBB08F]">
                Setoo Solutions
              </h3>

              <span className="text-sm bg-[#5B3A29] px-4 py-2 rounded-full">
                Jan 2025 - Mar 2025
              </span>

            </div>

            <p className="mt-6 text-xl font-semibold">
              Software Development Intern
            </p>

            <ul className="mt-6 space-y-3 text-gray-300">

              <li>
                • Developed Multi-Agent Recruitment System
              </li>

              <li>
                • Built Resume Screening Agent
              </li>

              <li>
                • Implemented Candidate Matching Logic
              </li>

              <li>
                • Developed Interview Scheduling Module
              </li>

              <li>
                • Designed Backend Data Processing Workflows
              </li>

              <li>
                • Integrated RESTful APIs
              </li>

              <li>
                • Worked with Python, Flask & Databases
              </li>

            </ul>

            

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;