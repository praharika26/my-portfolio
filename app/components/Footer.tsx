import React from "react";

const Footer = () => {
    return (
        <footer className="border-t border-primary/10 bg-background-dark py-12 px-6 md:px-16">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <a href="/" className="flex items-center gap-3 group">
                    <div className="size-6 text-primary transition-transform group-hover:scale-110">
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
                    <span className="font-bold text-lg">praharika.portfolio</span>
                </a>
                <div className="flex items-center gap-8">
                    <a
                        className="text-slate-400 hover:text-primary transition-colors"
                        href="https://www.behance.net/chpraharika"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Behance
                    </a>
                    <a
                        className="text-slate-400 hover:text-primary transition-colors"
                        href="http://www.linkedin.com/in/praharika-chappa-01a841295"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn
                    </a>
                    <a
                        className="text-slate-400 hover:text-primary transition-colors"
                        href="https://github.com/praharika26"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub
                    </a>
                    <a
                        className="text-slate-400 hover:text-primary transition-colors"
                        href="https://www.instagram.com/_harik.a?igsh=cXlxajI3Zmk1cWoy"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Instagram
                    </a>
                </div>
                <div className="text-slate-500 text-sm">
                    © 2024 praharika.portfolio. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
