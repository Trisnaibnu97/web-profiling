import { Terminal, Database, Smartphone, Globe } from 'lucide-react';

const About = () => {
  const skills = [
    { icon: <Globe className="text-brand-400" size={32} />, title: 'Frontend Dev', desc: 'React, Vue, TypeScript, Tailwind CSS' },
    { icon: <Database className="text-indigo-400" size={32} />, title: 'Backend Dev', desc: 'Node.js, Express, PostgreSQL, MongoDB' },
    { icon: <Smartphone className="text-purple-400" size={32} />, title: 'Responsive Design', desc: 'Mobile-first, Accessibility, UX/UI' },
    { icon: <Terminal className="text-green-400" size={32} />, title: 'DevOps & Tools', desc: 'Git, Docker, CI/CD, AWS' },
  ];

  return (
    <section id="about" className="py-20 bg-slate-900/50 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 md:w-2/3">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">About <span className="text-brand-400">Me</span></h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            I am an enthusiastic beginner in web development, currently focusing on building responsive and interactive front-end applications. I love learning new technologies, writing clean code, and constantly improving my skills to create better user experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index}
              className="glass p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                {skill.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{skill.title}</h3>
              <p className="text-slate-400 text-sm">{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
