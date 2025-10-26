import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaLaptopCode, FaHandshake, FaEnvelopeOpenText } from "react-icons/fa";
import Contact from "./Contact";

export default function Freelancing() {
  const [showContact, setShowContact] = useState(false);

  return (
    <div>
      {!showContact ? (
        <section
          id="freelancing"
          className="w-full min-h-screen bg-[#001F3F] text-gray-200 py-34 flex items-center justify-center  font-fira"
        >
          <div className="max-w-[1200px] w-full px-6 sm:px-8 text-center">
            <motion.h2
              className="text-4xl sm:text-5xl font-bold text-[#FFD97D] drop-shadow-md mb-8"
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Freelancing & Collaborations 🚀
            </motion.h2>

            <motion.p
              className="text-lg sm:text-xl leading-relaxed text-gray-300 max-w-3xl mx-auto text-justify"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
            >
              I’m currently open for exciting freelancing opportunities and
              collaborations! Whether you need a full-stack web application, API
              integration, or a sleek and modern frontend — I’d love to bring
              your vision to life with clean, efficient, and scalable code.
            </motion.p>

            {/* Cards */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-items-center">
              <motion.div
                className="bg-[#012B55] p-8 rounded-2xl shadow-lg max-w-[350px] text-justify"
                whileHover={{ scale: 1.05 }}
              >
                <FaLaptopCode className="text-[#FFD97D] text-5xl mb-4 mx-auto" />
                <h3 className="text-2xl font-semibold text-[#FFD97D] mb-3 text-center">
                  Web Development
                </h3>
                <p>
                  Responsive, fast, and user-friendly web applications built
                  with modern MERN stack technologies.
                </p>
              </motion.div>

              <motion.div
                className="bg-[#012B55] p-8 rounded-2xl shadow-lg max-w-[350px] text-justify"
                whileHover={{ scale: 1.05 }}
              >
                <FaHandshake className="text-[#FFD97D] text-5xl mb-4 mx-auto" />
                <h3 className="text-2xl font-semibold text-[#FFD97D] mb-3 text-center">
                  Collaborations
                </h3>
                <p>
                  Let’s build something great together — open to startup
                  projects, developer partnerships, and open-source work.
                </p>
              </motion.div>

              <motion.div
                className="bg-[#012B55] p-8 rounded-2xl shadow-lg max-w-[350px] text-justify"
                whileHover={{ scale: 1.05 }}
              >
                <FaEnvelopeOpenText className="text-[#FFD97D] text-5xl mb-4 mx-auto" />
                <h3 className="text-2xl font-semibold text-[#FFD97D] mb-3 text-center">
                  Hire Me
                </h3>
                <p>
                  Looking for a reliable developer? Let’s connect and discuss
                  your project needs.
                </p>
              </motion.div>
            </div>

            {/* Get in Touch Button */}
            <motion.button
              onClick={() => setShowContact(true)}
              className="inline-block mt-12 bg-[#FFD97D] text-[#001F3F] font-semibold py-3 px-8 rounded-full text-lg shadow-md hover:bg-yellow-400 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              📩 Get in Touch
            </motion.button>
          </div>
        </section>
      ) : (
        <Contact goBack={() => setShowContact(false)} />
      )}
    </div>
  );
}
