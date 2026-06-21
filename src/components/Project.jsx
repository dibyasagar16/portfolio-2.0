import TiltedCard from "./TiltedCard";

import {
    FaGithub,
    FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
    {
        title: "Pipeline & Monitoring",
        description: "Automated build, containerization and deployment using Jenkins, Docker and AWS.",
        tech: ["Jenkins", "Docker", "AWS (Ec2/ECR)", "GitHub", "Grafana", "Prometheus", "node_exporter", "cAdvisor"],
        github: "https://github.com/dibyasagar16/lyricify_2.0.git",
    },

    {
        title: "Pipeline for React App",
        description: "Automated the build, test, and deployment process of a React application using GitHub, Jenkins, and Docker.",
        tech: ["React.Js", "Tailwind", "Docker", "Jenkins", "Vagrant"],
        github: "https://github.com/dibyasagar16/youtube-clone.git",
    },

    {
        title: "Lyrics Card Generator",
        description: "Built a dynamic HTML/CSS/JS and PHP app integrating the Spotify API to search tracks, fetch lyrics, and generate shareable, custom lyric cards.",
        tech: ["HTML", "CSS", "JavaScript", "API"],
        github: "https://github.com/dibyasagar16/lyricify_2.0.git",
    },

];

export default function Projects() {
    return (
        <section
            id="projects"
            className="min-h-screen bg-black py-20 px-6"
        >
            <div className="max-w-7xl mx-auto">

                <h2 className="text-center text-5xl font-bold text-white">
                    Featured Projects
                </h2>

                <div className="grid md:grid-cols-3 gap-8 mt-16">

                    {projects.map((project) => (
                        <TiltedCard
                            key={project.title}
                            containerHeight="350px"
                            containerWidth="100%"
                            imageHeight="350px"
                            imageWidth="100%"
                        >
                            <div className="flex flex-col h-full">
                                <h3 className="text-2xl font-bold text-white">
                                    {project.title}
                                </h3>

                                <p className="text-zinc-400 mt-4">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-6">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 rounded-full text-zinc-300 border -zinc-300 text-sm"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-auto">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="
                                        flex
                                        items-center
                                        justify-center
                                        gap-2
                                        w-auto
                                        py-3
                                        rounded-xl
                                        border
                                         border-zinc-700
                                         bg-zinc-900
                                         text-zinc-300
                                         hover:border-purple-500
                                         hover:text-white
                                        transition-all
                                        duration-300
                                        cursor-none
                                        cursor-target
                                    "
                                    >
                                        <FaGithub />
                                        View Code
                                    </a>
                                </div>
                            </div>
                        </TiltedCard>
                    ))}

                </div>

            </div>
        </section>
    );
}