import Project1 from "../assets/Project1.png";
import Project2 from "../assets/Project2.png";
import { FaReact, FaNodeJs } from "react-icons/fa";
import {
  SiTailwindcss,
  SiRedux,
  SiFirebase,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "DevTinder – Developer Networking Platform",
      description:
        "Built a full-stack web app that helps developers connect through profiles and connection requests. Implemented secure JWT-based authentication and protected routes.",
      stack: [
        {
          name: "React.js",
          icon: <FaReact className="text-[#61DAFB] w-5 h-5" />,
        },
        {
          name: "Redux Toolkit",
          icon: <SiRedux className="text-purple-500 w-5 h-5" />,
        },
        {
          name: "Node.js",
          icon: <FaNodeJs className="text-[#3C873A] w-5 h-5" />,
        },
        {
          name: "Express.js",
          icon: <SiExpress className="text-white w-5 h-5" />,
        },
        {
          name: "MongoDB",
          icon: <SiMongodb className="text-[#4DB33D] w-5 h-5" />,
        },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss className="text-[#38BDF8] w-5 h-5" />,
        },
      ],
      github: "#",
      demo: "#",
      img: Project1,
    },
    {
      id: 2,
      title: "Netflix-GPT – AI-Powered Movie Recommendation Platform",
      description:
        "Created an AI-powered platform that uses GPT-3.5 for personalized movie suggestions and integrates TMDB API for real-time data. Designed responsive UI using Tailwind CSS and Firebase authentication.",
      stack: [
        {
          name: "React.js",
          icon: <FaReact className="text-[#61DAFB] w-5 h-5" />,
        },
        {
          name: "Redux Toolkit",
          icon: <SiRedux className="text-purple-500 w-5 h-5" />,
        },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss className="text-[#38BDF8] w-5 h-5" />,
        },
        {
          name: "Firebase",
          icon: <SiFirebase className="text-yellow-400 w-5 h-5" />,
        },
      ],
      github: "#",
      demo: "#",
      img: Project2,
    },
  ];

  return (
    <section
      id="projects"
      className="section py-34 bg-[#001F3F] text-white w-full  font-fira"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFD97D] text-center mb-10">
          Projects
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col bg-[#002A54]/70 rounded-2xl shadow-lg border border-[#FFD97D]/20 transition-transform duration-300 hover:scale-105 hover:shadow-[#FFD97D]/40 w-full"
            >
              {/* Project Image */}
              <div className="w-full h-48 md:h-56 lg:h-64 rounded-t-2xl overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Project Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg md:text-xl font-semibold text-[#FFD97D]">
                  {project.title}
                </h3>
                <p className="mt-2 text-gray-200 text-sm md:text-base leading-relaxed text-justify">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <h4 className="mt-3 text-sm font-semibold text-[#FFD97D]">
                  Tech Stack:
                </h4>
                <div className="mt-1 flex flex-wrap gap-3">
                  {project.stack.map((tech, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1 px-2 py-1 border border-[#FFD97D] rounded-md text-[#FFD97D] bg-[#FFD97D]/10"
                    >
                      {tech.icon}{" "}
                      <span className="text-xs md:text-sm">{tech.name}</span>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-5 flex gap-4 flex-wrap">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm md:text-base px-3 py-1 rounded-md bg-[#FFD97D]/20 text-[#FFD97D] hover:bg-[#FFD97D]/40 transition"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm md:text-base px-3 py-1 rounded-md bg-[#FFD97D]/20 text-[#FFD97D] hover:bg-[#FFD97D]/40 transition"
                  >
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
