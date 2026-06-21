import React from 'react';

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
    return (
        <nav
            className="py-3.5 md:px-8 md:py-4 flex items-center justify-between transition-all duration-300 select-none"
            style={{
                backdropFilter: 'blur(30px)',
                WebkitBackdropFilter: 'blur(20px)',
                backgroundColor: 'rgba(15, 5, 29, 0)',
                boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)'
            }}
        >
            <button onClick={() => scrollToSection("#hero")} className="flex items-center gap-2.5 group">

                <span className="text-white font-semibold px-1.5 text-[25px] tracking-wide cursor-target cursor-none">
                   <img src="../../public/favicon.png" alt="Logo" className='w-10 h-9' />
                </span>
            </button>


            <div className="flex items-center gap-6 md:gap-8">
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
                    type="button"
                    className="bg-white hover:bg-[#eaeaea] active:bg-[#d8d8d8] text-black font-semibold px-4.5 py-2 md:px-5.5 md:py-2.5 rounded-[12px] transition-all duration-200 text-[14.5px] leading-none tracking-tight shadow-md cursor-target cursor-none"
                >
                    Resume
                </button>
            </div>
        </nav>
    );
}