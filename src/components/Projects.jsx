import { FaGithub } from "react-icons/fa";

const Projects = () => {
  return (
    <section
      id="Projects"
      className="min-h-screen px-8 py-20"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-20">
          Projects
        </h2>

        <div className="space-y-10">

          {/* FRAUD CALL DETECTION */}

          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-lg hover:border-[#CBB08F]/40 duration-300">

            <div className="flex flex-col md:flex-row justify-between md:items-center gap-5 mb-8">

              <h3 className="text-3xl font-bold text-[#CBB08F]">
                Fraud Call Detection
              </h3>

              <a
                href="https://github.com/maheshwari1394/cnn_pcm"
                target="_blank"
                rel="noopener noreferrer"
                className="
                flex items-center gap-2
                px-6 py-3
                rounded-full
                bg-[#5B3A29]
                hover:bg-[#CBB08F]
                hover:text-black
                duration-300
                font-semibold
                w-fit
                "
              >
                <FaGithub size={20} />
                 GITHUB
              </a>

            </div>

            <ul className="space-y-4 text-gray-300 leading-8">

              <li>
                • Built a real-time Fraud Call Detection System using Python,
                TensorFlow, and CNN-based Deep Learning models, implementing
                AI-driven audio classification that flagged fraudulent calls
                with 94.0% accuracy.
              </li>

              <li>
                • Engineered a client-server architecture for PCM audio
                processing and real-time inference, enabling scalable Machine
                Learning deployment on 1,000+ calls/day with average latency
                under 500 ms.
              </li>

              <li>
                • Developed, trained, and optimized Deep Learning models for
                intelligent threat detection, improving fraud-call
                classification performance over the baseline rule-based system
                by 22%.
              </li>

              <li>
                • Collaborated with backend engineers to integrate the ML
                inference service into a production-facing Flask-based REST API
                pipeline.
              </li>

              <li>
                • Documented CNN model architecture, training workflow,
                inference pipeline, and deployment strategy.
              </li>

            </ul>

          </div>

          {/* MULTI AGENT RECRUITMENT SYSTEM */}

          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-lg hover:border-[#CBB08F]/40 duration-300">

            <div className="flex flex-col md:flex-row justify-between md:items-center gap-5 mb-8">

              <h3 className="text-3xl font-bold text-[#CBB08F]">
                Multi-Agent Recruitment System
              </h3>

              <a
                href="https://github.com/maheshwari1394/AIrecruit"
                target="_blank"
                rel="noopener noreferrer"
                className="
                flex items-center gap-2
                px-6 py-3
                rounded-full
                bg-[#5B3A29]
                hover:bg-[#CBB08F]
                hover:text-black
                duration-300
                font-semibold
                w-fit
                "
              >
                <FaGithub size={20} />
                GITHUB
              </a>

            </div>

            <ul className="space-y-4 text-gray-300 leading-8">

              <li>
                • Contributed to the backend development of a Multi-Agent
                Recruitment System, automating 5+ recruitment stages including
                screening, shortlisting, and interview scheduling.
              </li>

              <li>
                • Built and integrated 10+ REST APIs in Python with MySQL.
              </li>

              <li>
                • Developed data processing pipelines for candidate data
                management, reducing manual effort by 40%.
              </li>

              <li>
                • Created backend modules for candidate profiling, job-role
                matching, and workflow automation.
              </li>

              <li>
                • Collaborated in 2-week Agile sprints, delivering and testing
                backend features in a fast-paced startup environment.
              </li>

            </ul>


          </div>

          {/* AUTONOMOUS DISASTER & MEDICAL DRONE */}

          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-lg hover:border-[#CBB08F]/40 duration-300">

            <div className="flex flex-col md:flex-row justify-between md:items-center gap-5 mb-8">

              <h3 className="text-3xl font-bold text-[#CBB08F]">
                Autonomous Disaster & Medical Drone
              </h3>

            </div>

            <ul className="space-y-4 text-gray-300 leading-8">

              <li>
                • Designed and developed an autonomous disaster response and
                medical assistance drone for emergency situations, capable of
                rapid surveillance and payload delivery.
              </li>

              <li>
                • Integrated YOLOv5, OpenCV, and TensorFlow-based Computer
                Vision models for real-time object detection, victim
                identification, and environmental monitoring.
              </li>

              <li>
                • Implemented autonomous navigation using Pixhawk flight
                controller, GPS-based waypoint planning, and obstacle-aware
                flight operations.
              </li>

              <li>
                • Developed payload deployment mechanisms for emergency medical
                kit delivery and disaster-relief operations in inaccessible
                locations.
              </li>

              <li>
                • Secured AIR 1 at SPIT IEEE AESS Hackathon 2024 for innovative
                drone-based medical and surveillance solution.
              </li>

            </ul>

            

          </div>

        </div>

      </div>
    </section>
  );
};

export default Projects;