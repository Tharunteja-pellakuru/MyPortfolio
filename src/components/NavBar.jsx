import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";

export default function NavBar() {
  const siteData = {
    name: "Tharun Teja Pellakuru",
    title: "MERN Stack Developer",
    tagline: "Building performant web apps with React, Node, and SQLite.",
    currentRole: "Jr. Mern Stack Developer at Parivartan",
    location: "Hyderabad, India",
    email: "pellakurutharunteja@gmail.com",
    socials: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourusername",
    },
  };

  const links = [
    "home",
    "about",
    "education",
    "projects",
    "skills",
    "certifications",
    "freelancing",
  ];

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map((id) => document.getElementById(id));
      const scrollY = window.scrollY + 100;
      sections.forEach((section) => {
        if (
          section &&
          scrollY >= section.offsetTop &&
          scrollY < section.offsetTop + section.offsetHeight
        ) {
          setActive(section.id);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="w-full fixed top-3 z-50 flex flex-col items-center font-fira">
      {/* Navbar Container */}
      <div className="w-[90vw] max-w-[90vw] bg-[#002A54]/40 backdrop-blur-md border border-white/20 shadow-md rounded-xl h-24 flex items-center justify-between px-4 sm:px-6 md:px-8 transition-all hover:shadow-[#FFD97D]/30">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-bold text-xl sm:text-2xl md:text-2xl text-[#FFD97D] tracking-wide drop-shadow-sm"
        >
          {siteData.name}
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-6 xl:gap-8 items-center text-sm lg:text-base">
          {links.map((l) => (
            <motion.a
              key={l}
              href={`#${l}`}
              className={`capitalize font-semibold relative transition-all duration-300 ${
                active === l
                  ? "text-[#FFD97D] drop-shadow-sm"
                  : "text-gray-200 hover:text-[#FFD97D] hover:drop-shadow-sm"
              }`}
              whileHover={{ y: -2, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {l.replace("-", " ")}
              {active === l && (
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 -bottom-1 w-full h-0.5 bg-[#FFD97D] rounded shadow-sm"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FFD97D]"
          >
            {open ? (
              <HiX className="w-6 h-6 text-[#FFD97D] drop-shadow-sm" />
            ) : (
              <HiMenu className="w-6 h-6 text-[#FFD97D] drop-shadow-sm" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mt-2 bg-[#002A54]/40 backdrop-blur-md shadow-md border border-white/20 rounded-xl w-[90vw] max-w-[400px] flex flex-col items-center"
          >
            {links.map((l, i) => (
              <motion.a
                key={l}
                href={`#${l}`}
                className={`capitalize font-medium py-2 px-4 rounded-md transition-colors duration-300 w-full text-center ${
                  active === l
                    ? "bg-[#FFD97D] text-[#001F3F] shadow-md"
                    : "text-gray-200 hover:bg-[#FFD97D]/20 hover:text-[#FFD97D]"
                }`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: i * 0.05,
                  type: "spring",
                  stiffness: 300,
                }}
                whileHover={{ scale: 1.05 }}
              >
                {l.replace("-", " ")}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
