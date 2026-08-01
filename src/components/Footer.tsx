import { Code2, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-8 bg-slate-950">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2">
          <Code2 className="text-brand-400" size={20} />
          <span className="font-bold text-lg text-white">Porto<span className="text-brand-400">folio</span></span>
        </a>
        
        <p className="text-slate-400 text-sm flex items-center gap-1">
          Built with <Heart size={14} className="text-red-500 fill-red-500" /> using React & Tailwind
        </p>

        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
