import React from "react";

const PortfolioFooter = () => {
    return (
        <footer className="border-t border-primary/10 bg-slate-50 dark:bg-[#120a1a] px-6 lg:px-20 py-12 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 text-primary">
                        <span
                            className="material-symbols-outlined text-2xl"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                            diamond
                        </span>
                        <span className="font-bold text-lg text-slate-900 dark:text-slate-100">
                            praharika.portfolio
                        </span>
                    </div>
                    <p className="text-sm text-slate-500 max-w-xs">
                        Building digital experiences at the intersection of design and code.
                    </p>
                </div>
                <div className="flex flex-col items-center md:items-end gap-6">
                    <div className="flex gap-6">
                        <a
                            className="text-slate-500 hover:text-primary transition-colors flex items-center gap-2"
                            href="#"
                        >
                            <span className="material-symbols-outlined">code</span>
                        </a>
                        <a
                            className="text-slate-500 hover:text-primary transition-colors flex items-center gap-2"
                            href="#"
                        >
                            <span className="material-symbols-outlined">person_pin</span>
                        </a>
                        <a
                            className="text-slate-500 hover:text-primary transition-colors flex items-center gap-2"
                            href="#"
                        >
                            <span className="material-symbols-outlined">mail</span>
                        </a>
                        <a
                            className="text-slate-500 hover:text-primary transition-colors flex items-center gap-2"
                            href="#"
                        >
                            <span className="material-symbols-outlined">camera</span>
                        </a>
                        <a
                            className="text-slate-500 hover:text-primary transition-colors flex items-center gap-2"
                            href="#"
                        >
                            <span className="material-symbols-outlined">brush</span>
                        </a>
                    </div>
                    <p className="text-xs text-slate-500">
                        © 2024 praharika.portfolio. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default PortfolioFooter;
