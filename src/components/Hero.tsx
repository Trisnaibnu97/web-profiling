import { ArrowRight, Github, Linkedin, Twitter, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-28 min-h-screen flex items-center">
      <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center">
        
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-brand-500/30 text-brand-300 text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Available for new projects
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Building digital <br/>
            <span className="text-gradient">experiences</span> that matter.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed">
            I'm a Junior Frontend Developer passionate about learning and building interactive web experiences using technologies like React, TypeScript, and Tailwind CSS.
          </p>
          
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a 
              href="#portfolio" 
              className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-500 hover:bg-brand-600 text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/25"
            >
              View My Work <ArrowRight size={18} />
            </a>
            <a 
              href="#contact" 
              className="flex items-center gap-2 px-6 py-3.5 rounded-full glass hover:bg-white/10 text-white font-medium transition-all duration-300"
            >
              <Download size={18} /> Download CV
            </a>
          </div>
          
          <div className="flex items-center gap-5 pt-8 border-t border-white/10">
            <a href="#" className="p-2 text-slate-400 hover:text-brand-400 transition-colors"><Github size={24} /></a>
            <a href="#" className="p-2 text-slate-400 hover:text-brand-400 transition-colors"><Linkedin size={24} /></a>
            <a href="#" className="p-2 text-slate-400 hover:text-brand-400 transition-colors"><Twitter size={24} /></a>
          </div>
        </div>

        <div className="relative hidden md:flex justify-center items-center">
          <div className="relative w-80 h-[400px] rounded-3xl overflow-hidden glass p-3 transform rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl">
            <img 
              src="/profile.jpg" 
              alt="My Profile" 
              className="w-full h-full object-cover rounded-2xl"
            />
            
            {/* Decorative elements behind the image */}
            <div className="absolute -z-10 top-[-20px] right-[-20px] w-full h-full bg-brand-500/20 rounded-3xl blur-xl"></div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
