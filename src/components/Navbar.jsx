import React, { useState, useEffect } from 'react';

// const scrollToSection = (id) => {
//     const element = document.querySelector(id);

//     if (!element) return;

//     window.lenis?.scrollTo(element, {
//         offset: -100,
//         duration: 1.5,
//     });
// };

const scrollToSection = (id) => {
    const element = document.querySelector(id);

    if (!element) return;

    element.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
};

export default function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setMenuOpen(false);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const openResume = () => {
        window.open('/Resume_Dibya.pdf', '_blank', 'noopener, noreferre');
    }

    return (



        <nav
            className="relative px-4 py-3 md:px-8 md:py-4 flex items-center justify-between transition-all duration-300 select-none"
            style={{
                backdropFilter: 'blur(30px)',
                WebkitBackdropFilter: 'blur(20px)',
                backgroundColor: 'rgba(15, 5, 29, 0.1)',
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)'
            }}
        >
            <button onClick={() => scrollToSection("#hero")} className="flex items-center gap-2.5 group">

                <span className="text-white font-semibold px-1.5 text-[25px] tracking-wide cursor-target cursor-none">
                    <img src="/favicon.png" alt="Logo" className='w-10 h-9' />
                </span>
            </button>

            <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden text-white p-2"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-7 h-7"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    {menuOpen ? (
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    ) : (
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    )}
                </svg>
            </button>


            <div className="hidden md:flex items-center gap-6 md:gap-8">
                <div className="flex items-center gap-5 md:gap-7">
                    <button onClick={() => scrollToSection("#hero")} className="text-[15px] font-medium px-1.5 text-[#8c949e] hover:text-white transition-all duration-200 cursor-target cursor-none">
                        Home
                    </button>
                    <button onClick={() => scrollToSection("#skills")} className="text-[15px] font-medium px-1.5 text-[#8c949e] hover:text-white transition-all duration-200 cursor-target cursor-none">
                        Skills
                    </button>
                    <button onClick={() => scrollToSection("#projects")} className="text-[15px] font-medium px-1.5 text-[#8c949e] hover:text-white transition-all duration-200 cursor-target cursor-none">
                        Project
                    </button>
                    <button onClick={() => scrollToSection("#experience")} className="text-[15px] font-medium px-1.5 text-[#8c949e] hover:text-white transition-all duration-200 cursor-target cursor-none">
                        Experience
                    </button>
                    <button onClick={() => scrollToSection("#contact")} className="text-[15px] font-medium px-1.5 text-[#8c949e] hover:text-white transition-all duration-200 cursor-target cursor-none">
                        Contact
                    </button>

                </div>
                <button
                    onClick={openResume}
                    type="button"
                    className="bg-purple-600 hover:bg-purple-600 text-white font-semibold px-4.5 py-2 md:px-5.5 md:py-2.5 rounded-[12px] transition-all duration-200 text-[14.5px] leading-none tracking-tight shadow-md cursor-target cursor-none"
                >
                    Resume
                </button>
            </div>



            <div
                className={`
        md:hidden
        fixed
        top-[64px]
        left-0
        w-full
        z-40

        transition-all
        duration-300
        ease-out

        ${menuOpen
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-4 pointer-events-none"
                    }
    `}
                style={{
                    backdropFilter: "blur(30px)",
                    WebkitBackdropFilter: "blur(30px)",
                    backgroundColor: 'rgba(15, 5, 29, 0.45)',
                }}
            >
                <div className="flex flex-col py-6">

                    <button
                        onClick={() => {
                            scrollToSection("#hero");
                            setMenuOpen(false);
                        }}
                        className="py-3 text-white"
                    >
                        Home
                    </button>

                    <button
                        onClick={() => {
                            scrollToSection("#skills");
                            setMenuOpen(false);
                        }}
                        className="py-3 text-white"
                    >
                        Skills
                    </button>

                    <button
                        onClick={() => {
                            scrollToSection("#projects");
                            setMenuOpen(false);
                        }}
                        className="py-3 text-white"
                    >
                        Projects
                    </button>

                    <button
                        onClick={() => {
                            scrollToSection("#experience");
                            setMenuOpen(false);
                        }}
                        className="py-3 text-white"
                    >
                        Experience
                    </button>

                    <button
                        onClick={() => {
                            scrollToSection("#contact");
                            setMenuOpen(false);
                        }}
                        className="py-3 text-white"
                    >
                        Contact
                    </button>

                    <div className="px-4 pt-4">
                        <button
                            className="
                    w-full
                    bg-white
                    text-black
                    py-3
                    rounded-xl
                    font-semibold
                    "
                        >
                            Resume
                        </button>
                    </div>

                </div>
            </div>
        </nav>
    );
}