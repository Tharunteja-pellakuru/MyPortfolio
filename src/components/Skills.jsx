import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiRedux,
  SiJavascript,
  SiPython,
  SiMongodb,
  SiSqlite,
} from "react-icons/si";

export default function Skills() {
  const technicalSkills = [
    {
      name: "HTML",
      level: 90,
      icon: <FaHtml5 className="text-red-500 w-5 h-5" />,
    },
    {
      name: "CSS",
      level: 85,
      icon: <FaCss3Alt className="text-blue-500 w-5 h-5" />,
    },
    {
      name: "Tailwind CSS",
      level: 80,
      icon: <SiTailwindcss className="text-teal-400 w-5 h-5" />,
    },
    {
      name: "React.js",
      level: 85,
      icon: <FaReact className="text-blue-400 w-5 h-5" />,
    },
    {
      name: "Redux",
      level: 75,
      icon: <SiRedux className="text-purple-500 w-5 h-5" />,
    },
    {
      name: "JavaScript",
      level: 90,
      icon: <SiJavascript className="text-yellow-400 w-5 h-5" />,
    },
    {
      name: "Python",
      level: 70,
      icon: <SiPython className="text-blue-600 w-5 h-5" />,
    },
    {
      name: "SQLite",
      level: 80,
      icon: <SiSqlite className="text-blue-800 w-5 h-5" />,
    },
    {
      name: "MongoDB",
      level: 75,
      icon: <SiMongodb className="text-green-500 w-5 h-5" />,
    },
    {
      name: "Node.js",
      level: 80,
      icon: <FaNodeJs className="text-green-600 w-5 h-5" />,
    },
    {
      name: "Express.js",
      level: 80,
      icon: <FaNodeJs className="text-gray-300 w-5 h-5" />,
    },
    {
      name: "Git",
      level: 85,
      icon: <FaGitAlt className="text-orange-500 w-5 h-5" />,
    },
    {
      name: "GitHub",
      level: 85,
      icon: <FaGitAlt className="text-gray-200 w-5 h-5" />,
    },
  ];

  const professionalSkills = [
    { name: "Communication", level: 90 },
    { name: "Problem Solving", level: 85 },
    { name: "Leadership", level: 80 },
    { name: "Time Management", level: 85 },
  ];

  const getStars = (level) => {
    const totalStars = 5;
    const starLevel = (level / 100) * totalStars;
    const stars = [];
    for (let i = 1; i <= totalStars; i++) {
      if (i <= Math.floor(starLevel))
        stars.push(<FaStar key={i} className="text-yellow-400 w-4 h-4" />);
      else if (i - starLevel < 1)
        stars.push(
          <FaStarHalfAlt key={i} className="text-yellow-400 w-4 h-4" />
        );
      else
        stars.push(<FaRegStar key={i} className="text-yellow-400 w-4 h-4" />);
    }
    return stars;
  };

  const renderSkill = (s) => (
    <div className="flex-shrink-0 min-w-[180px] font-fira sm:min-w-[200px] md:min-w-[180px] lg:min-w-[220px] p-4 bg-[#002A54]/70 rounded-xl shadow-lg border border-[#FFD97D]/20 flex flex-col gap-2 items-center justify-center">
      <div className="flex items-center gap-2 font-semibold text-gray-100 text-lg text-center">
        {s.icon && s.icon}
        {s.name}
      </div>
      <div className="flex mt-2 gap-1">{getStars(s.level)}</div>
    </div>
  );

  return (
    <section
      id="skills"
      className="section py-34 bg-[#001F3F] text-white font-fira"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FFD97D] text-center mb-10">
          Skills
        </h2>

        {/* Technical Skills - Auto scrolling */}
        <div className="overflow-x-auto md:overflow-x-hidden relative scrollbar-none">
          <div className="flex gap-6 animate-scroll md:flex-wrap md:justify-center">
            {technicalSkills.map((skill, idx) => (
              <React.Fragment key={`tech-${idx}`}>
                {renderSkill(skill)}
              </React.Fragment>
            ))}
            {technicalSkills.map((skill, idx) => (
              <React.Fragment key={`dup-${idx}`}>
                {renderSkill(skill)}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Professional Skills */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {professionalSkills.map((skill, idx) => (
            <React.Fragment key={`prof-${idx}`}>
              {renderSkill(skill)}
            </React.Fragment>
          ))}
        </div>
      </div>

      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            display: flex;
            width: max-content;
            animation: scroll 20s linear infinite;
          }
          /* Hide scrollbar for all browsers */
          .scrollbar-none {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
          }
          .scrollbar-none::-webkit-scrollbar {
            display: none;  /* Chrome, Safari, Opera */
          }
          @media (max-width: 1024px) {
            .animate-scroll {
              animation: none;
              flex-wrap: wrap;
            }
          }
        `}
      </style>
    </section>
  );
}
