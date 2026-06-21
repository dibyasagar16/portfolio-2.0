import SpotlightCard from "./SpotlightCard";
import { useState } from "react";


const skills = [
  {
    title: "DevOps & Cloud",
    items: [
      "Linux",
      "Git",
      "Docker",
      "Jenkins",
      "Terraform",
      "AWS",
    ],
  },
  {
    title: "Monitoring & Logging",
    items: [
      "Prometheus",
      "Grafana",
      "Kibana",
      "Elastic",
    ],
  },
  {
    title: "Programming",
    items: [
      "Java",
      "JavaScript",
      "Python",
      "C",
      "C++",
    ],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "HTML",
      "CSS",
      "Tailwind",
      "Bootstrap",
    ],
  },
];

export default function Skills() {

  const [searchTerm, setSearchTerm] = useState("");

  const isSearching = searchTerm.trim() !== "";

  return (
    <section
      id="skills"
      className="min-h-screen bg-black pb-10 pt-30 px-6"
    >


      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-5xl font-bold text-white pb-5">
          Technical Skills
        </h2>

        <div className="max-w-xl mx-auto mb-1">

          <div className="relative">

            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-zinc-400 hover:text-white cursor-none cursor-target"
            >
              Clear
            </button>

            <input

              type="text"
              placeholder="Search skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="
              w-full
              px-12
              py-2
              rounded-xl
              bg-zinc-900
              border border-zinc-700
              text-white
              focus:outline-none
              focus:border-purple-500
              "
            />

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m1.85-5.65a7.5 7.5 0 11-15 0a7.5 7.5 0 0115 0z"
              />
            </svg>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {skills.map((category) => (
            <SpotlightCard
              key={category.title}
              className="border border-zinc-800 bg-zinc-950"
            >
              <h3 className="text-2xl font-semibold text-white mb-8">
                {category.title}
              </h3>



              <div className="flex flex-wrap gap-3">
                {category.items.map((skill) => {
                  const matches = skill
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase());

                  return (
                    <span
                      key={skill}
                      className={`
          px-4
          py-2
          rounded-xl
          border
          transition-all
          duration-300

          ${!isSearching
                          ? "border-zinc-700 bg-zinc-900 text-zinc-300"
                          : matches
                            ? "border-purple-500 bg-purple-500/10 text-white shadow-lg shadow-purple-500/20"
                            : "border-zinc-800 bg-zinc-900 text-zinc-600 opacity-30"
                        }
        `}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}