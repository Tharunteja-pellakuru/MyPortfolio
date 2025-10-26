import React from "react";
import Institute from "../assets/Institute.jpeg";
import College from "../assets/College.png";
import Juniorcollege from "../assets/Juniorcollege.png";
import School from "../assets/School.jpg";

export default function Education() {
  const educationData = [
    {
      img: Institute,
      degree: "Full Stack Web Development",
      course: "HTML, CSS, JS, React JS, Node JS, Express JS, SQLite",
      skills: "CCBP Nxt Wave",
    },
    {
      img: College,
      degree: "Bachelor Of Technology",
      course: "Electronics & Communication Engineering",
      skills: "NBKR Institute Of Science & Technology",
    },
    {
      img: Juniorcollege,
      degree: "Intermediate",
      course: "M.P.C",
      skills: "NBKR Science & Arts College",
    },
    {
      img: School,
      degree: "SSC",
      course: "10th Class",
      skills: "Z P High School",
    },
  ];

  return (
    <section
      id="education"
      className="section py-34 bg-[#001F3F] text-white w-full  font-fira"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFD97D] text-center mb-12">
          Education
        </h2>

        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2">
          {educationData.map((e, idx) => (
            <div
              key={idx}
              className="flex flex-col md:flex-col lg:flex-row items-center gap-5 p-6 bg-[#002A54]/70 rounded-2xl shadow-lg border border-[#FFD97D]/20 transition-transform duration-300 hover:scale-105 hover:shadow-[#FFD97D]/40 w-full"
            >
              {/* Image */}
              <div className="flex-shrink-0 w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-[#FFD97D] shadow-[0_0_15px_#FFD97D]">
                <img
                  src={e.img}
                  alt={e.degree}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Content */}
              <div className="text-center md:text-center lg:text-left flex-1">
                <h3 className="text-lg md:text-xl font-semibold text-[#FFD97D]">
                  {e.degree}
                </h3>
                <p className="text-gray-200 text-sm md:text-base mt-1">
                  {e.course}
                </p>
                <p className="text-gray-400 text-sm md:text-base mt-1 font-medium">
                  {e.skills}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
