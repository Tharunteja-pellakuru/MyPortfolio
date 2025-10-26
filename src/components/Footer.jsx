import React from "react";
import { siteData } from "../data";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full py-16 bg-[#001F3F] flex justify-center">
      {/* Glassy Footer Container */}
      <div className="w-[90vw] max-w-[90vw] bg-[#002A54]/40 backdrop-blur-md p-6 sm:p-8 md:p-10 rounded-xl border border-white/20 shadow-md flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left transition-all hover:shadow-[#FFD97D]/30">
        {/* Copyright */}
        <div className="text-sm text-gray-300">
          © {new Date().getFullYear()} {siteData.name}. All rights reserved.
        </div>

        {/* Social Links */}
        <div className="flex gap-5">
          <a
            href={siteData.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-gray-300 hover:text-[#FFD97D] transition-transform transform hover:scale-110"
          >
            <FaGithub size={22} />
          </a>
          <a
            href={siteData.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-gray-300 hover:text-[#FFD97D] transition-transform transform hover:scale-110"
          >
            <FaLinkedin size={22} />
          </a>
          <a
            href={siteData.socials.twitter}
            target="_blank"
            rel="noreferrer"
            aria-label="Twitter"
            className="text-gray-300 hover:text-[#FFD97D] transition-transform transform hover:scale-110"
          >
            <FaTwitter size={22} />
          </a>
        </div>

        {/* Tech Stack */}
        <div className="text-sm text-gray-300">
          Built with <span className="font-semibold text-[#FFD97D]">React</span>
          , <span className="font-semibold text-[#FFD97D]">Vite</span> &{" "}
          <span className="font-semibold text-[#FFD97D]">Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
