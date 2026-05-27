import React from "react";

const PortfolioHeader = () => {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 lg:px-20 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="text-primary">
                        <span
                            className="material-symbols-outlined text-4xl"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                            diamond
                        </span>
                    </div>
                    <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                        praharika.portfolio
                    </h1>
                </div>
                <nav className="hidden md:flex items-center gap-10">
                    <a
                        className="text-sm font-medium hover:text-primary transition-colors"
                        href="/"
                    >
                        Work
                    </a>
                    <a
                        className="text-sm font-medium hover:text-primary transition-colors"
                        href="#"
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
                        className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg text-sm font-bold transition-all transform hover:scale-105"
                    >
                        Let's Talk
                    </a>

                    <div className="size-10 rounded-full border-2 border-primary/30 overflow-hidden bg-slate-200 dark:bg-slate-800">
                        <img
                            alt="Profile"
                            className="w-full h-full object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSPcXsStL8Gzi9GPQ6fJW9gxiMr1gLYc-HUXPBUJ_WVRDs_mTeLJ7CcDzoi4rhQI6P4jlj3iU7u-vRjfCKMuhuDXNem_cMYJMwpMxa-tzqgIPJUoij4qXpA4Hz3FlU3lSYRhxyzFxCfGYMRFFVSeYXcGvmQX3Ck41ge7-B3g1QmTjlw5o2qD1jXBrFfRDoMF_csAclMz1nDI_sAvILrsuMKauwsJPe_hLRNOC_1pVOuukk94VF_MEfbCeNzDAlwA8zPlzUteH5EH0"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default PortfolioHeader;
