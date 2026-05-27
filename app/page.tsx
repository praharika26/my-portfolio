import Header from "./components/Header";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-6 md:px-16 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 order-2 md:order-1">
              <div className="space-y-4">
                <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs font-bold uppercase tracking-widest rounded-full">
                  Creative Technologist
                </span>
                <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-slate-100">
                  Building stories with <span className="text-primary">visuals</span> & technology
                </h1>
                <p className="text-lg md:text-xl text-slate-400 max-w-lg leading-relaxed">
                  Blending cinematic visual storytelling and cutting-edge technology to create immersive, data-driven digital experiences.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#work"
                  className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-[0_0_20px_rgba(127,19,236,0.4)] transition-all flex items-center justify-center"
                >
                  View Portfolio
                </a>
                <a
                  href="/hireme"
                  className="border border-primary/40 hover:bg-primary/5 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center"
                >
                  Get in touch
                </a>


              </div>

            </div>
            <div className="order-1 md:order-2">
              <div className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden border border-primary/20 shadow-2xl">
                <img
                  alt="praharika.portfolio Portrait"
                  className="w-full h-full object-cover object-top"
                  src="/hero2.jpeg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-900/40 py-24 scroll-mt-24" id="work">
          <div className="max-w-7xl mx-auto px-6 md:px-16">
            <div className="flex items-end justify-between mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl md:text-4xl font-bold">Creative Work</h2>
                <p className="text-slate-400">Curated gallery of photography, video, and design</p>
              </div>
              <a className="text-primary font-semibold flex items-center gap-2 group" href="#work">
                Explore Archive
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px] md:auto-rows-[400px]">
              <div className="md:col-span-8 md:row-span-2 group relative overflow-hidden rounded-2xl bg-black border border-white/5">
                <img
                  alt="Photography"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="/ph2.jpeg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Photography</span>
                  <h3 className="text-3xl font-bold text-white mb-4">Ethereal Landscapes</h3>
                  <p className="text-slate-300 max-w-md mb-6">
                    Capturing the raw beauty of natural light and shadow in urban environments.
                  </p>
                  <a
                    href="https://www.instagram.com/_harik.a?igsh=cXlxajI3Zmk1cWoy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit bg-white text-background-dark px-6 py-2 rounded-lg text-sm font-bold hover:bg-primary hover:text-white transition-colors"
                  >
                    View Project
                  </a>
                </div>
                <div className="absolute top-6 right-6 p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 opacity-100 group-hover:opacity-0 transition-opacity">
                  <span className="material-symbols-outlined text-white">photo_camera</span>
                </div>
              </div>
              <div className="md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-2xl bg-black border border-white/5">
                <img
                  alt="Video Editing"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="/video-home.jpeg"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-primary text-[10px] font-bold uppercase tracking-widest mb-1">
                    Cinematic Post
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3">Reel Montage '24</h3>
                  <a
                    href="https://www.behance.net/gallery/223563883/Edits"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-white hover:text-primary transition-colors"
                  >
                    Watch Reel <span className="material-symbols-outlined text-sm">play_circle</span>
                  </a>
                </div>
                <div className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 opacity-100 group-hover:opacity-0 transition-opacity">
                  <span className="material-symbols-outlined text-white">movie</span>
                </div>
              </div>
              <div className="md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-2xl bg-black border border-white/5">
                <img
                  alt="Graphic Design"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="/design22.png"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-primary text-[10px] font-bold uppercase tracking-widest mb-1">
                    Brand Identity
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3">Neon Genesis Poster</h3>
                  <a
                    href="https://www.behance.net/gallery/223552713/Story-designs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-white hover:text-primary transition-colors"
                  >
                    View Design <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </a>
                </div>
                <div className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 opacity-100 group-hover:opacity-0 transition-opacity">
                  <span className="material-symbols-outlined text-white">grid_view</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 scroll-mt-24" id="experiments">
          <div className="max-w-7xl mx-auto px-6 md:px-16">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">Tech Experiments</h2>
              <p className="text-slate-400 mt-2">Pushing the boundaries of web3 and AI</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900/40 border border-primary/10 rounded-2xl overflow-hidden hover:border-primary/40 transition-all flex flex-col group">
                <div className="h-64 overflow-hidden">
                  <img
                    alt="AI Fashion System"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src="/ai-fashion.jpeg"
                  />
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-primary/20 text-primary text-[10px] font-bold rounded">AI / ML</span>
                    <span className="px-2 py-1 bg-slate-700/50 text-slate-300 text-[10px] font-bold rounded">Pytorch</span>
                  </div>
                  <h3 className="text-2xl font-bold">AI Fashion Recommendation System</h3>
                  <p className="text-slate-400">
                    A deep learning model that suggests personalized style outfits based on environmental factors and
                    historical user preferences.
                  </p>
                  <a
                    href="https://stylesense.praharika.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary font-bold group w-fit"
                  >
                    View Website <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </a>
                </div>
              </div>
              <div className="bg-slate-900/40 border border-primary/10 rounded-2xl overflow-hidden hover:border-primary/40 transition-all flex flex-col group">
                <div className="h-64 overflow-hidden">
                  <img
                    alt="AgriTrust Project"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src="/agritrust.png"
                  />
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-1 bg-primary/20 text-primary text-[10px] font-bold rounded">
                      Blockchain
                    </span>
                    <span className="px-2 py-1 bg-slate-700/50 text-slate-300 text-[10px] font-bold rounded">
                      Ethereum
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold">AgriTrust Supply Chain</h3>
                  <p className="text-slate-400">
                    Decentralized application for tracking agricultural products from farm to table, ensuring transparency
                    and fair trade for farmers.
                  </p>
                  <a
                    href="https://agri-trust-dapp.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary font-bold group w-fit"
                  >
                    View Website <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary/5 py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold flex items-center gap-3 text-primary">
                  <span className="material-symbols-outlined">brush</span> Creative
                </h3>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    Art Direction
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    UI/UX Design
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    Video Editing
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    Canva
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    Figma
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    3D Modeling
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    Motion Graphics
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    Brand Identity
                  </span>
                </div>
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold flex items-center gap-3 text-primary">
                  <span className="material-symbols-outlined">code</span> Technical
                </h3>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    Python / PyTorch
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    React / Next.js
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    Solidity / Web3.js
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    Cloud Infrastructure
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    Generative AI
                  </span>
                  <span className="px-4 py-2 bg-background-dark border border-primary/20 rounded-lg text-sm">
                    API Development
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 scroll-mt-24" id="about">
          <div className="max-w-4xl mx-auto px-6 text-center space-y-12">
            <span className="material-symbols-outlined text-6xl text-primary opacity-50">format_quote</span>
            <h2 className="text-3xl md:text-5xl font-medium italic text-slate-200 leading-tight">
              "Technology is the brush, and data is the ink. My goal is to paint digital landscapes that feel as human
              and emotive as a single frame of cinema."
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
