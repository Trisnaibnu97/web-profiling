import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web App', 'E-Commerce', 'Landing Page'];

  const projects = [
    {
      title: 'My Personal Blog',
      category: 'Web App',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tech: ['HTML', 'CSS', 'JavaScript'],
      desc: 'A simple, responsive personal blog where I share my learning journey in web development.',
    },
    {
      title: 'Weather App',
      category: 'Web App',
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tech: ['React', 'API', 'Tailwind'],
      desc: 'An interactive weather application that fetches real-time data using a public API.',
    },
    {
      title: 'Coffee Shop Landing',
      category: 'Landing Page',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tech: ['HTML', 'Tailwind CSS'],
      desc: 'A beautiful and responsive landing page created for a local coffee shop concept.',
    },
    {
      title: 'Interactive To-Do List',
      category: 'Web App',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tech: ['React', 'JavaScript'],
      desc: 'A daily task management app with features to add, delete, and mark tasks as done.',
    }
  ];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-brand-400">Work</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">A selection of my recent projects, showcasing my expertise in building robust and scalable web applications.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat 
                  ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25' 
                  : 'glass text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <div key={index} className="group rounded-2xl overflow-hidden glass border-white/5 hover:border-brand-500/30 transition-colors duration-300">
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-500 transition-colors">
                    <Github size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-500 transition-colors">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
              <div className="p-6">
                <div className="text-brand-400 text-sm font-medium mb-2">{project.category}</div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-brand-300 transition-colors">{project.title}</h3>
                <p className="text-slate-400 mb-6">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(tech => (
                    <span key={tech} className="px-3 py-1 rounded-md bg-white/5 text-xs text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
