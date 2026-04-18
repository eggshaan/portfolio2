import { useState, useEffect } from 'react';
import { ArrowDown, ArrowUp, Home, User, Briefcase, Trophy, Star, Award, Terminal, Camera, Code, Database, Palette, Mail, Github, Linkedin, Instagram, Download } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isNavClosed, setIsNavClosed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = document.querySelectorAll('section');
      let current = 'home';
      sectionElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        // If the section is taking up the middle of the screen, it's the active one
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          current = el.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initialize on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsNavClosed(true);
  };

  return (
    <div className="w-full bg-black text-white selection:bg-cyan-500 selection:text-black font-sans flex relative">
      
      {/* Floating Sidebar Navigation */}
      <nav 
        onMouseLeave={() => setIsNavClosed(false)}
        className={`fixed left-0 top-0 h-full z-50 flex flex-col justify-center transition-all duration-300 backdrop-blur-md border-r border-zinc-900/50 overflow-hidden ${
          isNavClosed 
            ? 'w-16 bg-black/60' 
            : 'w-16 hover:w-56 bg-black/60 hover:bg-black/95 group'
        }`}
      >
        <div className="flex flex-col gap-10 w-56 px-5">
          <button 
            onClick={() => scrollToSection('home')} 
            className={`flex items-center gap-4 transition-all duration-300 w-full text-left ${
              activeSection === 'home' 
                ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' 
                : 'text-zinc-500 hover:text-cyan-400'
            }`}
            aria-label="Navigate to home"
          >
            <Home size={24} className="shrink-0" />
            <span className={`opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 font-medium tracking-wide lowercase whitespace-nowrap ${activeSection === 'home' ? 'text-cyan-400' : ''}`}>home</span>
          </button>
          
          <button 
            onClick={() => scrollToSection('about')} 
            className={`flex items-center gap-4 transition-all duration-300 w-full text-left ${
              activeSection === 'about' 
                ? 'text-fuchsia-500 drop-shadow-[0_0_8px_rgba(217,70,239,0.6)]' 
                : 'text-zinc-500 hover:text-fuchsia-500'
            }`}
            aria-label="Navigate to about me"
          >
            <User size={24} className="shrink-0" />
            <span className={`opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 font-medium tracking-wide lowercase whitespace-nowrap ${activeSection === 'about' ? 'text-fuchsia-500' : ''}`}>about me</span>
          </button>

          <button 
            onClick={() => scrollToSection('projects')} 
            className={`flex items-center gap-4 transition-all duration-300 w-full text-left ${
              activeSection === 'projects' 
                ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]' 
                : 'text-zinc-500 hover:text-yellow-400'
            }`}
            aria-label="Navigate to projects"
          >
            <Briefcase size={24} className="shrink-0" />
            <span className={`opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 font-medium tracking-wide lowercase whitespace-nowrap ${activeSection === 'projects' ? 'text-yellow-400' : ''}`}>selected works</span>
          </button>

          <button 
            onClick={() => scrollToSection('skills')} 
            className={`flex items-center gap-4 transition-all duration-300 w-full text-left ${
              activeSection === 'skills' 
                ? 'text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]' 
                : 'text-zinc-500 hover:text-emerald-400'
            }`}
            aria-label="Navigate to skills"
          >
            <Terminal size={24} className="shrink-0" />
            <span className={`opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 font-medium tracking-wide lowercase whitespace-nowrap ${activeSection === 'skills' ? 'text-emerald-400' : ''}`}>arsenal</span>
          </button>

          <button 
            onClick={() => scrollToSection('photography')} 
            className={`flex items-center gap-4 transition-all duration-300 w-full text-left ${
              activeSection === 'photography' 
                ? 'text-violet-400 drop-shadow-[0_0_8px_rgba(167,139,250,0.6)]' 
                : 'text-zinc-500 hover:text-violet-400'
            }`}
            aria-label="Navigate to photography"
          >
            <Camera size={24} className="shrink-0" />
            <span className={`opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 font-medium tracking-wide lowercase whitespace-nowrap ${activeSection === 'photography' ? 'text-violet-400' : ''}`}>photography</span>
          </button>

          <button 
            onClick={() => scrollToSection('contact')} 
            className={`flex items-center gap-4 transition-all duration-300 w-full text-left ${
              activeSection === 'contact' 
                ? 'text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.6)]' 
                : 'text-zinc-500 hover:text-orange-500'
            }`}
            aria-label="Navigate to contact"
          >
            <Mail size={24} className="shrink-0" />
            <span className={`opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 font-medium tracking-wide lowercase whitespace-nowrap ${activeSection === 'contact' ? 'text-orange-500' : ''}`}>contact</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area - padded left to account for the unexpanded 4rem (w-16) sidebar */}
      <main className="flex-1 w-full pl-16">
        
        {/* Hero Section */}
        <section id="home" className="min-h-screen w-full flex flex-col justify-center px-8 sm:px-16 md:px-32 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-[128px]"></div>
            <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-[128px]"></div>
          </div>

          <div className="z-10 w-full max-w-7xl mx-auto flex flex-col items-start">
            <div className="font-mono text-cyan-400 text-sm md:text-base tracking-widest lowercase m-[0px]">
              // portfolio v1.0
            </div>
            <h1 className="text-6xl sm:text-8xl md:text-[10rem] font-bold tracking-tighter text-white leading-none lowercase"><span className="">eshaan virani</span><span className="text-cyan-400"><span className="italic">.</span></span></h1>
            <div className="flex items-center gap-6">
              <p className="text-xl sm:text-3xl md:text-4xl tracking-tighter lowercase p-[0px] text-[#ff0000] text-[#ff4d4d] font-sans font-bold mx-[5px] my-[10px]"><span className=""><span className="italic">creative engineer</span></span></p>
              <div className="flex items-center gap-4 text-zinc-500">
                <a href="https://www.linkedin.com/in/eshaanvirani/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors duration-300" aria-label="LinkedIn">
                  <Linkedin size={28} />
                </a>
                <a href="https://www.instagram.com/eggscamera" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors duration-300" aria-label="Instagram">
                  <Instagram size={28} />
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-12 left-0 w-full flex justify-center z-20">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-cyan-400 hover:text-white transition-colors duration-300 animate-bounce cursor-pointer p-4 rounded-full hover:bg-cyan-500/10"
              aria-label="Scroll to about section"
            >
              <ArrowDown size={32} />
            </button>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen w-full flex flex-col justify-center px-8 sm:px-16 md:px-32 relative">
          <div className="z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-24">
            <div className="flex-1">
              <div className="font-mono text-fuchsia-500 text-sm md:text-base tracking-widest lowercase m-[0px]">
                // 01. introduction
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-white mb-12 lowercase">
                about <span className="text-fuchsia-500">me</span>
              </h2>
              <div className="max-w-3xl text-zinc-400 text-lg sm:text-xl md:text-2xl leading-relaxed space-y-6">
                <p>I am a student at UIUC majoring in computer science with a passion for photography and machine learning. </p>
                <p>I want to keep building around people and their experiences.</p>
              </div>
            </div>
            
            <div className="relative group shrink-0">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative h-64 w-64 md:h-80 md:w-80 rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
                <img 
                  src="/images/headshot.jpg" 
                  alt="Eshaan Virani"
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-12 left-0 w-full flex justify-center z-20">
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-fuchsia-500 hover:text-white transition-colors duration-300 animate-bounce cursor-pointer p-4 rounded-full hover:bg-fuchsia-500/10"
              aria-label="Scroll to projects section"
            >
              <ArrowDown size={32} />
            </button>
          </div>
        </section>

        {/* Projects / Selected Works Section */}
        <section id="projects" className="min-h-screen w-full flex flex-col justify-start py-32 px-8 sm:px-16 md:px-32 relative">
          <div className="z-10 w-full max-w-7xl mx-auto flex flex-col min-h-full">
            <div className="flex flex-col md:items-start items-center">
              <div className="font-mono text-yellow-400 text-sm md:text-base tracking-widest lowercase text-center md:text-left m-[0px]">
                // 02. projects
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-white mb-24 lowercase text-center md:text-left">
                selected <span className="text-yellow-400">works</span>
              </h2>
            </div>

            <div className="flex flex-col gap-32 mb-32">
              
              {/* Project 1 */}
              <div className="flex flex-col md:flex-row items-center gap-12 group">
                <div className="w-full md:w-1/2 relative">
                  <div className="absolute -inset-2 bg-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
                    <img 
                      src="/images/atio.avif" 
                      alt="Atio Solutions" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                  </div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col items-start gap-6">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase tracking-widest">
                    <Trophy size={14} className="animate-pulse" />
                    <span>1st @ FAo "MObile Experience" Hackathon</span>
                  </div>
                  <h3 className="text-4xl sm:text-5xl font-bold tracking-tighter lowercase group-hover:text-cyan-400 transition-colors">Atio solutions</h3>
                  <p className="text-zinc-400 text-lg md:text-xl leading-relaxed">
                    Search and browse the ATIO knowledge base by challenge, region, and SDGs. AI-powered and voice search, bookmarks, offline downloads, and accessibility built in. Built with Expo (React Native). Explore solutions we’re growing together. <a href="https://www.loom.com/share/981984a845134b32a0b32812e455dfac" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-white transition-colors duration-300 underline decoration-cyan-500/30 hover:decoration-white underline-offset-4">see demo</a>
                  </p>
                  <div className="flex flex-wrap gap-2 text-sm font-mono text-zinc-500">
                    <span className="text-white">react</span> <span className="text-cyan-500">/</span>
                    <span className="text-white">typescript</span> <span className="text-cyan-500">/</span>
                    <span className="text-white">python</span> <span className="text-cyan-500">/</span>
                    <span className="text-white">sqlite</span>
                  </div>
                </div>
              </div>

              {/* Project 2 */}
              <div className="flex flex-col md:flex-row-reverse items-center gap-12 group">
                <div className="w-full md:w-1/2 relative">
                  <div className="absolute -inset-2 bg-fuchsia-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
                    <img 
                      src="/images/navigo.avif" 
                      alt="Navigo" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                  </div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col items-start gap-6">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-400 text-xs font-mono uppercase tracking-widest">
                    <Star size={14} className="animate-pulse" />
                    <span>Selected for ISTC Showcase @ Google</span>
                  </div>
                  <h3 className="text-4xl sm:text-5xl font-bold tracking-tighter lowercase group-hover:text-fuchsia-400 transition-colors">navigo</h3>
                  <p className="text-zinc-400 text-lg md:text-xl leading-relaxed">
                    A smart airport navigation app that makes traveling stress-free. Using the powerful MappedIn SDK and real-time flight information, Navigo automatically directs travelers to the right gate as soon as they arrive at the airport. With clear visual maps and step-by-step vocal directions available in multiple languages, Navigo ensures passengers never get lost, no matter where they’re flying. <a href="https://www.loom.com/share/376ef43324954d79bb011cc870ca74dd" target="_blank" rel="noopener noreferrer" className="text-fuchsia-400 hover:text-white transition-colors duration-300 underline decoration-fuchsia-500/30 hover:decoration-white underline-offset-4">see demo</a>
                  </p>
                  <div className="flex flex-wrap gap-2 text-sm font-mono text-zinc-500">
                    <span className="text-white">mappedInSDK</span> <span className="text-fuchsia-500">/</span>
                    <span className="text-white">flask</span> <span className="text-fuchsia-500">/</span>
                    <span className="text-white">typescript</span> <span className="text-fuchsia-500">/</span>
                    <span className="text-white">react</span>
                  </div>
                </div>
              </div>

              {/* Project 3 */}
              <div className="flex flex-col md:flex-row items-center gap-12 group">
                <div className="w-full md:w-1/2 relative">
                  <div className="absolute -inset-2 bg-yellow-400/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
                    <img 
                      src="/images/vendi.avif" 
                      alt="Vendi" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                  </div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col items-start gap-6">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 text-xs font-mono uppercase tracking-widest">
                    <Award size={14} className="animate-pulse" />
                    <span>2nd @ "Hack for the world"&nbsp;&nbsp;</span>
                  </div>
                  <h3 className="text-4xl sm:text-5xl font-bold tracking-tighter lowercase group-hover:text-yellow-400 transition-colors">Vendi</h3>
                  <p className="text-zinc-400 text-lg md:text-xl leading-relaxed">
                    A dynamic food discovery app with a built-in map and two-sided platform. Food vendors can easily share their location, menus, and updates, while users can explore and track vendors through an advanced, selective search engine. Whether browsing by cuisine, price, or proximity, Vendi connects people directly to unique food spots in real time. <a href="https://www.loom.com/share/9d155b56e30d45b882c8683a6e34465c" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-white transition-colors duration-300 underline decoration-yellow-500/30 hover:decoration-white underline-offset-4">see demo</a>
                  </p>
                  <div className="flex flex-wrap gap-2 text-sm font-mono text-zinc-500">
                    <span className="text-white">flask</span> <span className="text-yellow-400">/</span>
                    <span className="text-white">HTML</span> <span className="text-yellow-400">/</span>
                    <span className="text-white">javascript</span> <span className="text-yellow-400">/</span>
                    <span className="text-white">tailwind</span>
                  </div>
                </div>
              </div>

            </div>
            
            <div className="mt-auto w-full flex justify-center pb-12">
              <button 
                onClick={() => scrollToSection('skills')}
                className="text-yellow-400 hover:text-white transition-colors duration-300 animate-bounce cursor-pointer p-4 rounded-full hover:bg-yellow-400/10"
                aria-label="Scroll to skills section"
              >
                <ArrowDown size={32} />
              </button>
            </div>

          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="min-h-screen w-full flex flex-col justify-start py-32 px-8 sm:px-16 md:px-32 relative">
          <div className="z-10 w-full max-w-7xl mx-auto flex flex-col min-h-full">
            <div className="flex flex-col md:items-start items-center">
              <div className="font-mono text-emerald-400 text-sm md:text-base tracking-widest lowercase text-center md:text-left m-[0px]">
                // 03. skills
              </div>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-white mb-24 lowercase text-center md:text-left">
                technical <span className="text-emerald-400">arsenal</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-32">
              
              {/* Frontend */}
              <div className="group p-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-emerald-500/50 transition-colors duration-500 relative">
                <div className="absolute inset-0 bg-emerald-500/5 blur-2xl rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>
                <div className="text-emerald-400 mb-6 transition-transform group-hover:-translate-y-1 duration-300">
                  <Code size={40} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold mb-6 lowercase text-white">frontend</h3>
                <ul className="space-y-4 text-zinc-400 font-mono text-sm lowercase">
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> react / next.js</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> typescript</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> tailwind css</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> framer motion</li>
                </ul>
              </div>

              {/* Backend */}
              <div className="group p-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-emerald-500/50 transition-colors duration-500 relative">
                <div className="absolute inset-0 bg-emerald-500/5 blur-2xl rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>
                <div className="text-emerald-400 mb-6 transition-transform group-hover:-translate-y-1 duration-300">
                  <Database size={40} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold mb-6 lowercase text-white">backend</h3>
                <ul className="space-y-4 text-zinc-400 font-mono text-sm lowercase">
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> node.js</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> postgresql / supabase</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> python</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> redis</li>
                </ul>
              </div>

              {/* Creative */}
              <div className="group p-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-emerald-500/50 transition-colors duration-500 relative">
                <div className="absolute inset-0 bg-emerald-500/5 blur-2xl rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>
                <div className="text-emerald-400 mb-6 transition-transform group-hover:-translate-y-1 duration-300">
                  <Palette size={40} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold mb-6 lowercase text-white">creative</h3>
                <ul className="space-y-4 text-zinc-400 font-mono text-sm lowercase">
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> three.js / webgl</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> gsap</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> figma</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> lightroom</li>
                </ul>
              </div>

            </div>

            <div className="mt-auto w-full flex justify-center pb-12">
              <button 
                onClick={() => scrollToSection('photography')}
                className="text-emerald-400 hover:text-white transition-colors duration-300 animate-bounce cursor-pointer p-4 rounded-full hover:bg-emerald-400/10"
                aria-label="Scroll to photography section"
              >
                <ArrowDown size={32} />
              </button>
            </div>
          </div>
        </section>

        {/* Photography Section */}
        <section id="photography" className="min-h-screen w-full flex flex-col justify-start py-32 px-8 sm:px-16 md:px-32 relative">
          <div className="z-10 w-full max-w-7xl mx-auto flex flex-col min-h-full">
            
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 w-full">
              <div className="flex flex-col md:items-start items-center w-full md:w-auto">
                <div className="font-mono text-violet-400 text-sm md:text-base tracking-widest lowercase text-center md:text-left m-[0px]">
                  // 04. photography
                </div>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-white lowercase">
                  my <span className="text-violet-400">lens</span>
                </h2>
              </div>
              <p className="text-zinc-500 font-mono text-sm md:text-base lowercase max-w-sm text-center md:text-right pb-2 md:pb-4 w-full md:w-auto">
                see more <a href="https://www.instagram.com/eggscamera" target="_blank" rel="noopener noreferrer" className="text-violet-400 hover:text-white transition-colors duration-300 underline decoration-violet-500/30 hover:decoration-white underline-offset-4">@eggscamera</a>
              </p>
            </div>

            {/* Masonry-style Layout */}
            <div className="columns-1 md:columns-2 gap-6 space-y-6 mb-32">
              
              {/* Architecture - Landscape (3:2) */}
              <div className="break-inside-avoid group relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 cursor-crosshair aspect-[3/2]">
                <img 
                  src="/images/landscape1.jpg"
                  alt="Photography — landscape"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>

              {/* Portrait - Tall (4:5) */}
              <div className="break-inside-avoid group relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 cursor-crosshair aspect-[4/5]">
                <img 
                  src="/images/portrait1.jpg"
                  alt="Photography — portrait"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>

              {/* Street Neon - Portrait (3:4) */}
              <div className="break-inside-avoid group relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 cursor-crosshair aspect-[3/4]">
                <img 
                  src="/images/portrait2.jpg"
                  alt="Photography — portrait"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>

              {/* Landscape - Wide (16:9) */}
              <div className="break-inside-avoid group relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 cursor-crosshair aspect-video">
                <img 
                  src="/images/landscape2.jpg"
                  alt="Photography — landscape"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>

            </div>
            
            <div className="mt-auto w-full flex justify-center pb-12">
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-violet-400 hover:text-white transition-colors duration-300 animate-bounce cursor-pointer p-4 rounded-full hover:bg-violet-400/10"
                aria-label="Scroll to contact section"
              >
                <ArrowDown size={32} />
              </button>
            </div>

          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-screen w-full flex flex-col justify-center py-32 px-8 sm:px-16 md:px-32 relative">
          <div className="z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
            
            <div className="font-mono text-orange-500 text-sm md:text-base tracking-widest lowercase m-[0px] mb-4">
              // 05. contact
            </div>
            <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-white mb-8 lowercase text-center">
              let's <span className="text-orange-500">connect</span>
            </h2>
            <p className="text-zinc-400 font-mono text-base md:text-lg lowercase max-w-2xl text-center mb-16">
              open for freelance opportunities, collaborations, or just a chat about code and design.
            </p>

            <a 
              href="mailto:eviraniwork@gmail.com" 
              className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-white hover:text-orange-500 transition-colors duration-300 mb-16 lowercase border-b-2 border-transparent hover:border-orange-500 pb-2"
            >
              eviraniwork@gmail.com
            </a>

            <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mb-20">
              {/* GitHub */}
              <a 
                href="https://github.com/eggshaan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 text-zinc-500 hover:text-orange-500 transition-colors duration-300"
              >
                <div className="w-16 h-16 rounded-full border border-zinc-800 bg-zinc-900/50 flex items-center justify-center group-hover:border-orange-500/50 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all duration-300 group-hover:-translate-y-1">
                  <Github size={28} />
                </div>
                <span className="font-mono text-xs tracking-widest lowercase">github</span>
              </a>

              {/* LinkedIn */}
              <a 
                href="https://www.linkedin.com/in/eshaanvirani/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 text-zinc-500 hover:text-orange-500 transition-colors duration-300"
              >
                <div className="w-16 h-16 rounded-full border border-zinc-800 bg-zinc-900/50 flex items-center justify-center group-hover:border-orange-500/50 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all duration-300 group-hover:-translate-y-1">
                  <Linkedin size={28} />
                </div>
                <span className="font-mono text-xs tracking-widest lowercase">linkedin</span>
              </a>

              {/* Instagram */}
              <a 
                href="https://www.instagram.com/eggscamera" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 text-zinc-500 hover:text-orange-500 transition-colors duration-300"
              >
                <div className="w-16 h-16 rounded-full border border-zinc-800 bg-zinc-900/50 flex items-center justify-center group-hover:border-orange-500/50 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all duration-300 group-hover:-translate-y-1">
                  <Instagram size={28} />
                </div>
                <span className="font-mono text-xs tracking-widest lowercase">instagram</span>
              </a>

              {/* Spotify */}
              <a 
                href="https://open.spotify.com/user/31saf2cc6lhut6tuzyrzoq4oo45i" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 text-zinc-500 hover:text-orange-500 transition-colors duration-300"
              >
                <div className="w-16 h-16 rounded-full border border-zinc-800 bg-zinc-900/50 flex items-center justify-center group-hover:border-orange-500/50 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all duration-300 group-hover:-translate-y-1">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="28" 
                    height="28" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M8 11.973c2.5-1.473 5.5-.973 7.5.527"></path>
                    <path d="M9 15c1.5-1 4-1 5 .5"></path>
                    <path d="M7 9c2-1 6-2 10 .5"></path>
                  </svg>
                </div>
                <span className="font-mono text-xs tracking-widest lowercase">spotify</span>
              </a>
            </div>

            <a 
              href="/Eshaan-Virani-Resume.pdf" 
              download="Eshaan-Virani-Resume.pdf"
              className="flex items-center gap-3 px-8 py-4 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-500 font-mono tracking-widest uppercase hover:bg-orange-500 hover:text-black hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-all duration-300 group"
            >
              <Download size={20} className="group-hover:-translate-y-1 transition-transform" />
              <span>download resume</span>
            </a>

            <div className="mt-32 w-full flex justify-center">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-zinc-600 hover:text-white transition-colors duration-300 cursor-pointer p-4 rounded-full hover:bg-zinc-800/50 flex flex-col items-center gap-2 font-mono text-xs tracking-widest"
                aria-label="Scroll to top"
              >
                <ArrowUp size={24} />
                <span>back to top</span>
              </button>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}