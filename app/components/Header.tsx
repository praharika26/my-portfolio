import React from "react";

const Header = () => {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-dark/80 backdrop-blur-md px-6 md:px-16 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <a href="/" className="flex items-center gap-3 group">
                    <div className="size-8 text-primary transition-transform group-hover:scale-110">
                        <svg
                            fill="none"
                            viewBox="0 0 48 48"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                clipRule="evenodd"
                                d="M24 0.757355L47.2426 24L24 47.2426L0.757355 24L24 0.757355ZM21 35.7574V12.2426L9.24264 24L21 35.7574Z"
                                fill="currentColor"
                                fillRule="evenodd"
                            ></path>
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">praharika.portfolio</h2>
                </a>
                <nav className="hidden md:flex items-center gap-10">
                    <a
                        className="text-sm font-medium hover:text-primary transition-colors"
                        href="#work"
                    >
                        Work
                    </a>
                    <a
                        className="text-sm font-medium hover:text-primary transition-colors"
                        href="#experiments"
                    >
                        Experiments
                    </a>
                    <a
                        className="text-sm font-medium hover:text-primary transition-colors"
                        href="#about"
                    >
                        About
                    </a>
                    <a
                        className="text-sm font-medium hover:text-primary transition-colors"
                        href="/hireme"
                    >
                        Contact
                    </a>


                </nav>
                <div className="flex items-center gap-4">
                    <a
                        href="/hireme"
                        className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg text-sm font-bold transition-all transform hover:scale-105 active:scale-95"
                    >
                        Hire Me
                    </a>
                </div>

            </div>
        </header>
    );
};

export default Header;
