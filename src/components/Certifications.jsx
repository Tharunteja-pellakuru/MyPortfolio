import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript, SiSqlite, SiPython } from "react-icons/si";

import JavaScript from "../assets/JavaScript_Certificate.jpg";
import ReactJs from "../assets/ReactJS_Certificate.jpg";
import ReactCert from "../assets/React_Certificate.png";
import NodeJS from "../assets/NodeJS_Certificate.jpg";
import SQlite from "../assets/SQlite_Certificate.jpg";
import Python from "../assets/Python_Certificate.jpg";

const certifications = [
  {
    name: "JavaScript - Nxt Wave",
    img: JavaScript,
    Icon: SiJavascript,
    color: "text-yellow-400",
  },
  {
    name: "ReactJS - Nxt Wave",
    img: ReactJs,
    Icon: FaReact,
    color: "text-blue-400",
  },
  {
    name: "ReactJS - Namstey Dev",
    img: ReactCert,
    Icon: FaReact,
    color: "text-blue-400",
  },
  {
    name: "NodeJS - Nxt Wave",
    img: NodeJS,
    Icon: FaNodeJs,
    color: "text-green-600",
  },
  {
    name: "SQLite - Nxt Wave",
    img: SQlite,
    Icon: SiSqlite,
    color: "text-blue-800",
  },
  {
    name: "Python - Nxt Wave",
    img: Python,
    Icon: SiPython,
    color: "text-yellow-400",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-34 bg-[#001F3F] text-white  font-fira"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#FFD97D] text-center mb-10">
          Certifications
        </h2>

        <div className="overflow-hidden">
          <div className="flex animate-scroll gap-8">
            {certifications.concat(certifications).map((cert, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-72 sm:w-80 md:w-96 lg:w-[24rem] bg-[#002A54]/70 rounded-xl shadow-lg border border-[#FFD97D]/20 p-6 flex flex-col items-center"
              >
                <img
                  src={cert.img}
                  alt={cert.name}
                  className="w-full h-56 sm:h-64 md:h-72 lg:h-80 object-contain rounded-md mb-4"
                />
                <div className="flex flex-col items-center gap-2 mt-2">
                  <cert.Icon className={`w-12 h-12 ${cert.color}`} />
                  <p className="text-center text-base sm:text-lg font-semibold">
                    {cert.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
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
            animation: scroll 30s linear infinite;
          }
        `}
      </style>
    </section>
  );
}
