import { useRef } from "react";

import { motion, useScroll, useSpring } from "framer-motion"

const milestones = [
    {
        year: "2023",
        title: "Joined VOIS India",
        description:
            "Started my professional journey as a DevOps Engineer, supporting production environments and learning enterprise workflows.",
    },

    {
        year: "2024",
        title: "Production Monitoring & Incident Management",
        description:
            "Worked with Kibana and Elasticsearch to monitor production systems, investigate issues, and collaborate with teams.",
    },

    {
        year: "2025",
        title: "Cloud & DevOps Upskilling",
        description:
            "Expanded knowledge in AWS, Docker, Jenkins, Linux, and automation while contributing to operational improvements.",
    },

    {
        year: "2026",
        title: "CI/CD & Infrastructure Projects",
        description:
            "Worked on projects involving Jenkins pipelines, Docker containers, AWS deployment workflows, monitoring, and automation.",
    },
];

export default function Experience() {

    const timelineRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start center", "end center"],
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
    });

    return (
        <section
            id="experience"
            className="bg-black pt-20 pb-10 px-6"
        >
            <div className="max-w-5xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-20">
                    <h2 className="text-5xl font-bold text-white">
                        Experience Journey
                    </h2>

                    <p className="text-zinc-400 mt-4">
                        Growth, learning and milestones
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative" ref={timelineRef}>

                    {/* Vertical Line */}
                    {/* Base Line */}
                    <div
                        className="
  absolute
  left-1/2
  top-0
  bottom-0
  w-[2px]
  bg-zinc-800
  -translate-x-1/2
  hidden md:block
  "
                    />

                    {/* Animated Line */}
                    <motion.div
                        style={{ scaleY }}
                        className="
  absolute
  left-1/2
  top-0
  bottom-0
  w-[2px]
  bg-purple-500
  origin-top
  -translate-x-1/2
  hidden md:block
  shadow-lg
  shadow-purple-500/80
  "
                    />

                    {milestones.map((item, index) => (
                        <div
                            key={item.year}
                            className={`
                relative
                flex
                items-center
                mb-16

                ${index % 2 === 0
                                    ? "md:flex-row"
                                    : "md:flex-row-reverse"
                                }
              `}
                        >
                            {/* Card */}

                            <motion.div
                                initial={{
                                    opacity: 0,
                                    x: index % 2 === 0 ? -100 : 100,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    x: 0,
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.3,
                                }}
                                transition={{
                                    duration: 0.7,
                                    ease: "easeOut",
                                }}
                                className="
  w-full
  md:w-[45%]
  bg-zinc-950
  border
  border-zinc-800
  rounded-2xl
  p-6
  hover:border-purple-500
  hover:shadow-lg
  hover:shadow-blue-500/10
  transition-all
  duration-300
  "
                            >
                                <span
                                    className="
                  inline-block
                  px-3
                  py-1
                  rounded-full
                  text-sm
                  bg-purple-500/10
                  border
                  border-purple-500/20
                  text-purple-300
                  mb-4
                  "
                                >
                                    {item.year}
                                </span>

                                <div className="flex flex-wrap items-center gap-3">

                                    <h3 className="text-2xl font-bold text-white">
                                        {item.title}
                                    </h3>

                                    {item.year === "2026" && (
                                        <span
                                            className=" px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 border border-green-500/20 text-green-400 "
                                        >
                                            Current Position
                                        </span>
                                    )}

                                </div>

                                <p className="text-zinc-400 mt-4 leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>

                            {/* Timeline Dot */}
                            <div
                                className="
                hidden md:flex
                absolute
                left-1/2
                -translate-x-1/2
                w-5
                h-5
                rounded-full
                bg-purple-500
shadow-lg
shadow-purple-500/80
animate-pulse
                z-10
                "
                            />
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}