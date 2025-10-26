import { motion } from "framer-motion";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSqlite,
} from "react-icons/si";

export default function About() {
  return (
    <section id="about" className="w-full py-34 bg-[#001F3F]  font-fira">
      <div className="w-full px-4 sm:px-6 lg:px-12 max-w-[1300px] mx-auto">
        {/* Section Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFD97D] text-center drop-shadow-md">
          About Me
        </h2>

        {/* Two Column Layout */}
        <div className="mt-12 flex flex-col lg:flex-row items-start gap-12">
          {/* Left Side - About Text */}
          <div className="w-full lg:w-[80%] text-gray-200 leading-relaxed text-base sm:text-lg md:text-lg text-justify">
            <p>
              I’m a passionate{" "}
              <span className="text-[#FFD97D] font-semibold">
                MERN Stack Developer
              </span>{" "}
              with a strong focus on building clean, responsive, and scalable
              web applications. I graduated from{" "}
              <span className="text-green-400 font-semibold">
                NBKR Institute of Science and Technology
              </span>{" "}
              and trained at{" "}
              <span className="text-[#FFD97D] font-semibold">NxtWave CCBP</span>
              , where I strengthened my full-stack development skills.
            </p>
            <br />
            <p>
              I’ve developed projects like{" "}
              <span className="text-green-400 font-semibold">Netflix GPT</span>{" "}
              – an AI-based streaming assistant, and{" "}
              <span className="text-green-400 font-semibold">DevTinder</span> –
              a platform for developer collaboration.
            </p>
            <br />
            <p>
              Currently, I work as a{" "}
              <span className="text-[#FFD97D] font-semibold">
                Jr. MERN Stack Developer
              </span>{" "}
              at{" "}
              <span className="text-green-400 font-semibold">
                Parivartan Multimedia & Software Solutions Pvt. Ltd.
              </span>
              , contributing to dynamic and efficient web solutions.
            </p>
          </div>

          {/* Right Side - Tech Stack */}
          <div className="w-full lg:w-[20%] flex flex-col items-center">
            <h3 className="text-xl sm:text-2xl font-semibold text-[#FFD97D] mb-4 text-center">
              Tech Stack
            </h3>
            <div className="flex flex-wrap lg:flex-col items-center justify-center gap-4 text-gray-200">
              <div className="flex items-center gap-2">
                <SiReact className="text-[#61DAFB] w-6 h-6" /> React.js
              </div>
              <div className="flex items-center gap-2">
                <SiNodedotjs className="text-[#3C873A] w-6 h-6" /> Node.js
              </div>
              <div className="flex items-center gap-2">
                <SiExpress className="text-white w-6 h-6" /> Express.js
              </div>
              <div className="flex items-center gap-2">
                <SiMongodb className="text-[#4DB33D] w-6 h-6" /> MongoDB
              </div>
              <div className="flex items-center gap-2">
                <SiSqlite className="text-[#003B57] w-6 h-6" /> SQLite
              </div>
            </div>
          </div>
        </div>

        {/* Freelancing Note */}
        <div className="flex justify-center mt-10">
          <motion.p
            className="text-[#FFD97D] font-semibold text-center text-lg sm:text-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.2, 1, 0.5, 1, 0.3, 1] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "loop",
            }}
          >
            🚀 Open to exciting freelancing opportunities and new collaborations
            in web development 💻✨
          </motion.p>
        </div>
      </div>
    </section>
  );
}
