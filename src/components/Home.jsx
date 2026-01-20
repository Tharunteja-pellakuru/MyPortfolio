import React from "react";
import { siteData } from "../data";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import Profile from "../assets/Profile.jpeg";

export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12 py-12 font-fira bg-[#001F3F]"
    >
      <div className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16">
        {/* Profile Image */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="flex-shrink-0 w-32 sm:w-40 md:w-48 lg:w-56 xl:w-64 h-32 sm:h-40 md:h-48 lg:h-56 xl:h-64 rounded-full border-2 border-[#FFD97D] shadow-md flex items-center justify-center mx-auto lg:mx-0 bg-[#001F3F]"
        >
          <img
            src={Profile}
            alt="profile"
            className="rounded-full w-full h-full object-cover"
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="flex-1 flex flex-col text-center lg:text-left mt-6 lg:mt-0"
        >
          <h1
            className="font-bold text-[#FFD97D] leading-tight mb-4"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Hi, I’m {siteData.name}
          </h1>

          <p
            className="text-gray-200 mb-4"
            style={{ fontSize: "clamp(1rem, 2.5vw, 1.5rem)" }}
          >
            Jr. MERN Stack Developer at{" "}
            <span className="text-green-400 font-semibold px-1 sm:px-2 py-1 rounded">
              eParivartan Multimedia & Software Solutions Pvt. Ltd
            </span>
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-4 sm:gap-5">
            <a
              href="#freelancing"
              className="flex items-center justify-center px-6 py-3 rounded-lg bg-[#FFD97D] text-[#001F3F] font-semibold shadow-md hover:shadow-lg transition-all duration-300"
            >
              Hire Me
            </a>

            <a
              href={siteData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3 border border-gray-800 rounded-lg text-white bg-[#333] hover:bg-[#444] transition-all duration-300"
            >
              <FaGithub size={20} /> GitHub
            </a>

            <a
              href={siteData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3 border border-[#0077B5] rounded-lg text-white bg-[#0077B5] hover:bg-[#005582] transition-all duration-300"
            >
              <FaLinkedin size={20} /> LinkedIn
            </a>

            <a
              href={`mailto:${siteData.email}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3 border border-gray-300 rounded-lg bg-white hover:bg-gray-100 transition-all duration-300"
            >
              <SiGmail size={20} className="text-[#D93025]" />{" "}
              <span className="text-black font-medium">Gmail</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
