import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaDownload,
} from "react-icons/fa";

export default function Hero() {
    return (
        <section className="h-screen flex items-center justify-center" id="hero">
            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                {/* Main Heading */}
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight">
                    Hi, I'm{" "}
                    <span className="">
                        Dibya Sagar Samal
                    </span>
                </h1>

                {/* Subtitle */}
                <h2 className="mt-6 text-2xl md:text-3xl text-white font-semibold">
                    DevOps Engineer & Web Developer
                </h2>

                {/* Description */}
                <p className="mt-6 text-gray-200 text-lg max-w-xl px-6 mx-auto leading-relaxed">
                    Building scalable cloud infrastructure, automating deployment
                    pipelines, and crafting modern web experiences using AWS,
                    Docker, Jenkins, Linux and React.
                </p>

                {/* Social Icons */}
                <div className="flex justify-center gap-6 mt-10">
                    <a
                        href="https://github.com/dibyasagar16"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-14 h-14 rounded-xl bg-black/40 border flex items-center justify-center text-white text-xl hover:scale-110 transition duration-300 cursor-none cursor-target"
                        style={{
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            backgroundColor: 'rgba(15, 5, 29, 0.45)',
                            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)'
                        }}
                    >
                        <FaGithub />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/dibya-sagar-samal/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-14 h-14 rounded-xl bg-black/40 border flex items-center justify-center text-white text-xl hover:scale-110 transition duration-300 cursor-none cursor-target"
                        style={{
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            backgroundColor: 'rgba(15, 5, 29, 0.45)',
                            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)'
                        }}
                    >
                        <FaLinkedin />
                    </a>

                    <a
                        href="mailto:dibyasagar16@gmail.com"
                        className="w-14 h-14 rounded-xl bg-black/40 border flex items-center justify-center text-white text-xl hover:scale-110 transition duration-300 cursor-none cursor-target"
                        style={{
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            backgroundColor: 'rgba(15, 5, 29, 0.45)',
                            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)'
                        }}
                    >
                        <FaEnvelope />
                    </a>
                </div>
            </div>

        </section>

    );
}