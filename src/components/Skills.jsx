const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen px-8 py-20"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-20">
          Skills
        </h2>

        <div className="space-y-12">

          {/* Languages */}

          <div>
            <h3 className="text-2xl font-bold text-[#CBB08F] mb-6">
              Languages
            </h3>

            <div className="flex flex-wrap gap-4">
              {["Java", "Python", "JavaScript"].map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-[#5B3A29] duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Databases */}

          <div>
            <h3 className="text-2xl font-bold text-[#CBB08F] mb-6">
              Databases
            </h3>

            <div className="flex flex-wrap gap-4">
              {["MySQL", "MongoDB"].map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-[#5B3A29] duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Frameworks */}

          <div>
            <h3 className="text-2xl font-bold text-[#CBB08F] mb-6">
              Frameworks & Libraries
            </h3>

            <div className="flex flex-wrap gap-4">
              {[
                "React.js",
                "Node.js",
                "TensorFlow",
                "PyTorch",
                "Scikit-Learn",
                "Pandas",
                "NumPy",
                "REST APIs"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-[#5B3A29] duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}

          <div>
            <h3 className="text-2xl font-bold text-[#CBB08F] mb-6">
              Tools
            </h3>

            <div className="flex flex-wrap gap-4">
              {[
                "Git",
                "GitHub",
                "Postman",
                "Power BI",
                "Hugging Face"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-[#5B3A29] duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Concepts */}

          <div>
            <h3 className="text-2xl font-bold text-[#CBB08F] mb-6">
              Core Concepts
            </h3>

            <div className="flex flex-wrap gap-4">
              {[
                "DSA",
                "OOP",
                "AI/ML",
                "Deep Learning",
                "Computer Vision",
                "Computer Networks"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-[#5B3A29] duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;