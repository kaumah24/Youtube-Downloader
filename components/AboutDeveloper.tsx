
import React from 'react';
import { ExternalLink, Github, Linkedin, Mail, Code2, Globe, Target, Award, Coffee, Zap } from 'lucide-react';

interface AboutDeveloperProps {
  theme: 'dark' | 'light';
}

const AboutDeveloper: React.FC<AboutDeveloperProps> = ({ theme }) => {
  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-16 duration-1000">
      <div className={`p-10 md:p-20 rounded-[4rem] border shadow-[0_40px_100px_rgba(0,0,0,0.1)] dark:shadow-none overflow-hidden relative ${
        theme === 'dark' ? 'bg-[#18181b] border-white/5' : 'bg-white border-black/5'
      }`}>
        {/* Architectural Decorations */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-600/5 to-transparent pointer-events-none"></div>
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-600/5 rounded-full blur-[120px]"></div>

        <div className="relative z-10 space-y-20">
          <div className="flex flex-col lg:flex-row gap-16 items-center lg:items-start text-center lg:text-left">
            {/* High-End Avatar Frame */}
            <div className="shrink-0 relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#FF0000] to-indigo-600 rounded-[3rem] blur-2xl opacity-20 animate-pulse"></div>
              <div className={`w-56 h-56 rounded-[3rem] border-8 flex items-center justify-center p-2 relative overflow-hidden transition-transform duration-700 hover:rotate-3 ${
                theme === 'dark' ? 'border-zinc-800 bg-zinc-900' : 'border-slate-100 bg-slate-50'
              }`}>
                <div className="w-full h-full rounded-[2rem] bg-gradient-to-br from-zinc-800 to-zinc-950 flex flex-col items-center justify-center gap-2 overflow-hidden relative">
                  <Code2 size={72} className="text-[#FF0000] relative z-10" />
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#FF0000] text-white p-3 rounded-2xl shadow-2xl border-4 border-white dark:border-zinc-900 group">
                <Award size={24} className="animate-bounce" />
              </div>
            </div>

            {/* Content Core */}
            <div className="space-y-8 flex-1">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] font-black uppercase tracking-[0.4em]">
                   <Target size={12} />
                   <span>Engineering Excellence</span>
                </div>
                <h2 className={`text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] ${theme === 'dark' ? 'text-white' : 'text-[#0f0f0f]'}`}>
                  Kaumah <br />
                  <span className="text-[#FF0000]">Fullstack</span> <br />
                  Architect
                </h2>
              </div>
              
              <p className={`text-lg md:text-xl leading-relaxed font-medium opacity-80 ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>
                Crafting digital experiences that merge cutting-edge technology with uncompromising aesthetics. From high-performance AI engines to fluid frontend interfaces, I turn complex requirements into seamless reality.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-5">
                <a 
                  href="https://kaumahfullstackdeveloper.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-2xl bg-[#FF0000] text-white text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 transition-all hover:bg-[#CC0000] hover:shadow-2xl hover:shadow-red-600/40 active:scale-95 shadow-xl"
                >
                  <Globe size={18} />
                  Main Portfolio
                  <ExternalLink size={14} />
                </a>
                
                <a 
                  href="mailto:contact@kaumah.dev"
                  className={`px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 transition-all active:scale-95 border ${
                    theme === 'dark' ? 'bg-white/5 border-white/10 hover:bg-white/10 text-white' : 'bg-black/5 border-black/10 hover:bg-black/10 text-zinc-900'
                  }`}
                >
                  <Mail size={18} />
                  Get In Touch
                </a>
              </div>
            </div>
          </div>

          {/* Stats & Capability Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20 pt-20 border-t dark:border-white/5 border-black/5 relative z-10">
            <div className="space-y-6">
               <div className="flex items-center gap-3 text-[#FF0000]">
                  <Zap size={20} fill="currentColor" />
                  <h4 className="text-[11px] font-black uppercase tracking-[0.3em]">Specialization</h4>
               </div>
               <div className="flex flex-wrap gap-2">
                  {['React', 'TypeScript', 'Node.js', 'AI Integration', 'Cloud Native'].map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-zinc-500/10 opacity-70">{tag}</span>
                  ))}
               </div>
            </div>

            <div className="space-y-4 bg-zinc-500/5 p-8 rounded-[2rem]">
               <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">System Impact</div>
               <div className="flex items-end gap-2">
                  <span className={`text-5xl font-black ${theme === 'dark' ? 'text-white' : 'text-[#0f0f0f]'}`}>120+</span>
                  <span className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Projects Deployed</span>
               </div>
               <div className="w-full h-1 bg-red-600/20 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-[#FF0000]"></div>
               </div>
            </div>

            <div className="space-y-4 flex flex-col justify-center">
               <div className="flex items-center gap-4 group cursor-pointer hover:translate-x-2 transition-transform">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-500">
                     <Github size={20} />
                  </div>
                  <div>
                     <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Open Source</p>
                     <p className="text-sm font-black">GitHub Profile</p>
                  </div>
               </div>
               <div className="flex items-center gap-4 group cursor-pointer hover:translate-x-2 transition-transform">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                     <Linkedin size={20} />
                  </div>
                  <div>
                     <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Professional</p>
                     <p className="text-sm font-black">LinkedIn Network</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Subtle Motivational Footer */}
      <div className="text-center mt-12 opacity-30">
         <p className="text-[10px] font-black uppercase tracking-[0.5em] flex items-center justify-center gap-3">
            <Coffee size={12} />
            Built with focus and precision
         </p>
      </div>
    </div>
  );
};

export default AboutDeveloper;
