
import React, { useState, useEffect } from 'react';
import VideoInput from './components/VideoInput';
import VideoCard from './components/VideoCard';
import DownloadPanel from './components/DownloadPanel';
import AIInsights from './components/AIInsights';
import AboutDeveloper from './components/AboutDeveloper';
import { GeminiService } from './services/geminiService';
import { VideoMetadata, AIAnalysis, AppStatus } from './types';
import { Youtube, Github, Layers, Zap, ShieldCheck, Sun, Moon, Play, User, ExternalLink, Sparkles, ChevronRight } from 'lucide-react';

const gemini = new GeminiService();

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [videoData, setVideoData] = useState<VideoMetadata | null>(null);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'about'>('home');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') as 'dark' | 'light' || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const fetchVideoDetails = async (url: string) => {
    setStatus(AppStatus.LOADING);
    setVideoData(null);
    setAnalysis(null);
    setActiveTab('home');

    // Simulate real fetching delay
    setTimeout(async () => {
      const mockData: VideoMetadata = {
        id: "vortex-demo-id",
        title: "Building the Future of AI Video Tools in 2025",
        author: "Kaumah Dev",
        thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
        duration: "12:45",
        views: "1.2M",
        description: "In this exclusive deep-dive, we explore how VortexDL leverages Gemini 3 Flash to transform simple video metadata into actionable intelligence. Learn how to stay ahead in the rapidly evolving web landscape.",
        publishedAt: "Now"
      };
      
      setVideoData(mockData);
      setStatus(AppStatus.READY);

      try {
        setStatus(AppStatus.ANALYZING);
        const result = await gemini.analyzeVideo(mockData);
        setAnalysis(result);
        setStatus(AppStatus.READY);
      } catch (err) {
        console.error("Analysis failed:", err);
        setStatus(AppStatus.ERROR);
      }
    }, 1800);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className={`min-h-screen transition-colors duration-700 selection:bg-red-500/30 selection:text-red-700 dark:selection:text-red-200 ${theme === 'dark' ? 'bg-[#0f0f0f]' : 'bg-[#f9f9f9]'}`}>
      {/* Dynamic Background */}
      <div className="fixed inset-0 yt-pattern pointer-events-none opacity-20"></div>
      
      {/* Floating Branded Decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <Youtube size={300} className="absolute -top-20 -left-20 rotate-12 text-[#FF0000] opacity-[0.03] dark:opacity-[0.05] animate-float" />
        <Play size={180} className="absolute bottom-20 -right-20 rotate-[-25deg] text-[#FF0000] opacity-[0.02] dark:opacity-[0.04]" />
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-red-600/5 dark:bg-red-600/[0.02] blur-[150px] rounded-full animate-pulse"></div>
      </div>

      {/* Navigation Header */}
      <nav className={`sticky top-0 z-50 glass h-16 px-6 flex items-center justify-between border-b ${theme === 'dark' ? 'border-white/5 shadow-2xl shadow-black/50' : 'border-black/5 shadow-sm'}`}>
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="p-1.5 bg-[#FF0000] rounded-lg group-hover:scale-110 transition-transform duration-500 shadow-xl shadow-red-600/40">
            <Youtube size={22} fill="white" className="text-white" />
          </div>
          <span className={`font-black text-xl tracking-tighter flex items-center ${theme === 'dark' ? 'text-white' : 'text-[#0f0f0f]'}`}>
            VORTEX<span className="text-[#FF0000]">DL</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <button 
            onClick={() => setActiveTab('home')}
            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-2 ${activeTab === 'home' ? 'bg-[#FF0000] text-white' : 'text-zinc-500 hover:text-red-500 hover:bg-red-500/5'}`}
          >
            <Zap size={12} className={activeTab === 'home' ? 'fill-current' : ''} />
            Downloader
          </button>
          <button 
            onClick={() => setActiveTab('about')}
            className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-2 ${activeTab === 'about' ? 'bg-[#FF0000] text-white' : 'text-zinc-500 hover:text-red-500 hover:bg-red-500/5'}`}
          >
            <User size={12} className={activeTab === 'about' ? 'fill-current' : ''} />
            The Developer
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme}
            className={`p-2.5 rounded-xl border transition-all active:scale-90 ${
              theme === 'dark' 
                ? 'border-white/10 text-zinc-400 hover:bg-white/5' 
                : 'border-black/10 text-zinc-600 hover:bg-black/5'
            }`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a 
            href="https://kaumahfullstackdeveloper.netlify.app/" 
            target="_blank" 
            className="hidden sm:flex bg-[#0f0f0f] dark:bg-white text-white dark:text-[#0f0f0f] px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#FF0000] dark:hover:bg-[#FF0000] dark:hover:text-white transition-all active:scale-95 shadow-lg"
          >
            Portfolio
          </a>
        </div>
      </nav>

      {/* Application Stage */}
      <main className="max-w-7xl mx-auto px-6 py-12 md:py-24 relative z-10">
        {activeTab === 'home' ? (
          <div className="space-y-24">
            {/* Hero Header */}
            <div className="text-center space-y-10 animate-in fade-in slide-in-from-top-12 duration-1000">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-red-600/5 text-[#FF0000] text-[10px] font-black uppercase tracking-[0.3em] border border-red-600/10 shadow-sm mx-auto">
                <Sparkles size={14} className="fill-current animate-pulse" />
                <span>Next-Gen Asset Matrix</span>
              </div>
              
              <h1 className={`text-6xl md:text-[9rem] font-black tracking-tighter leading-[0.85] ${theme === 'dark' ? 'text-white' : 'text-[#0f0f0f]'}`}>
                Extract <span className="text-[#FF0000]">Everything.</span> <br />
                <span className="opacity-10 dark:opacity-20 italic">Instant. Pure. AI.</span>
              </h1>
              
              <p className={`text-xl md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed opacity-90 ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>
                Dissect YouTube videos with unprecedented depth. Reclaim high-fidelity assets and leverage Gemini's cognitive brain for instant content mastery.
              </p>

              <div className="pt-6 relative">
                <VideoInput onSearch={fetchVideoDetails} loading={status === AppStatus.LOADING} />
                {/* Floating "Live" Badge for illustration */}
                <div className="absolute -top-4 right-[15%] hidden lg:flex items-center gap-2 bg-emerald-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                  System Active
                </div>
              </div>
            </div>

            {/* Results Grid */}
            <div className="transition-all duration-1000 min-h-[500px]">
              {videoData ? (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 items-start">
                  <div className="xl:col-span-2 space-y-12 animate-in fade-in slide-in-from-left-8 duration-1000">
                    <VideoCard metadata={videoData} />
                    <AIInsights analysis={analysis} loading={status === AppStatus.ANALYZING} />
                  </div>
                  <div className="xl:col-span-1 animate-in fade-in slide-in-from-right-8 duration-1000">
                    <div className="sticky top-24 space-y-8">
                      <DownloadPanel />
                      {/* Supplementary Info Card */}
                      <div className="glass p-8 rounded-[2.5rem] space-y-4">
                         <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#FF0000]">
                            <ShieldCheck size={14} />
                            <span>Privacy Shield</span>
                         </div>
                         <p className="text-xs font-bold opacity-60">Your queries are processed through an encrypted pipeline. No data is stored, ever.</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="animate-in fade-in zoom-in duration-1000 flex flex-col items-center">
                  {/* Modern Illustration */}
                  <div className="relative w-96 h-96 mb-20">
                    <div className="absolute inset-0 bg-red-600/10 rounded-full blur-[100px] animate-pulse"></div>
                    <div className="relative z-10 w-full h-full flex items-center justify-center">
                       <div className="w-64 h-64 relative group">
                          <div className="absolute inset-0 bg-white dark:bg-zinc-800 rounded-[3rem] shadow-2xl rotate-3 group-hover:rotate-6 transition-transform"></div>
                          <div className="absolute inset-0 bg-[#FF0000] rounded-[3rem] shadow-2xl -rotate-3 group-hover:-rotate-6 transition-transform flex items-center justify-center">
                             <Play size={80} fill="white" className="text-white ml-4 drop-shadow-lg" />
                          </div>
                          {/* Animated floating particles */}
                          <div className="absolute -top-10 -right-10 w-20 h-20 bg-emerald-400 rounded-3xl animate-bounce shadow-xl flex items-center justify-center" style={{ animationDuration: '4s' }}>
                             <Zap size={32} className="text-white fill-current" />
                          </div>
                          <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-indigo-500 rounded-full animate-pulse shadow-xl flex items-center justify-center" style={{ animationDuration: '6s' }}>
                             <Sparkles size={40} className="text-white fill-current" />
                          </div>
                       </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                    {[
                      { 
                        title: 'Vortex Protocol', 
                        desc: 'Multi-threaded streaming allows for massive bandwidth allocation during the recovery phase.',
                        icon: <Zap size={24} />,
                        theme: 'from-red-500/20 to-red-600/5 text-[#FF0000]'
                      },
                      { 
                        title: 'Cognitive Brain', 
                        desc: 'AI-driven insights that go beyond transcription, analyzing patterns, tone, and visual context.',
                        icon: <Sparkles size={24} />,
                        theme: 'from-indigo-500/20 to-indigo-600/5 text-indigo-500'
                      },
                      { 
                        title: 'Native Quality', 
                        desc: 'Access original source streams for maximum fidelity in 4K, 8K, and high-bitrate audio formats.',
                        icon: <Layers size={24} />,
                        theme: 'from-emerald-500/20 to-emerald-600/5 text-emerald-500'
                      }
                    ].map((feature, i) => (
                      <div key={i} className={`p-10 rounded-[3rem] border transition-all hover:-translate-y-3 group duration-500 ${
                        theme === 'dark' 
                        ? 'bg-[#18181b]/50 border-white/5 hover:border-[#FF0000]/30' 
                        : 'bg-white border-black/5 hover:border-[#FF0000]/20 shadow-xl shadow-black/[0.02]'
                      }`}>
                        <div className={`p-5 rounded-2xl w-fit group-hover:scale-125 group-hover:rotate-12 transition-all mb-8 bg-gradient-to-br ${feature.theme}`}>
                          {feature.icon}
                        </div>
                        <h3 className={`text-2xl font-black tracking-tight mb-4 ${theme === 'dark' ? 'text-white' : 'text-[#0f0f0f]'}`}>{feature.title}</h3>
                        <p className={`text-base leading-relaxed font-medium opacity-60 ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}>{feature.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <AboutDeveloper theme={theme} />
        )}
      </main>

      {/* Footer System */}
      <footer className={`py-24 px-6 mt-12 border-t ${theme === 'dark' ? 'border-white/5' : 'border-black/10'}`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 items-start gap-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-[#FF0000] rounded-lg">
                <Youtube size={16} fill="white" className="text-white" />
              </div>
              <span className={`font-black text-xl tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-[#0f0f0f]'}`}>VORTEX<span className="text-[#FF0000]">DL</span></span>
            </div>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed max-w-xs">
              Built with precision for content creators, researchers, and professional archivists. Leveraging Gemini 3's neural architecture.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF0000]">Technology</h4>
              <ul className="space-y-2 text-sm font-bold opacity-60">
                <li className="hover:text-red-500 cursor-pointer">Gemini AI</li>
                <li className="hover:text-red-500 cursor-pointer">Vortex Node</li>
                <li className="hover:text-red-500 cursor-pointer">Security Core</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF0000]">Developer</h4>
              <ul className="space-y-2 text-sm font-bold opacity-60">
                <li className="hover:text-red-500 cursor-pointer" onClick={() => setActiveTab('about')}>Bio</li>
                <li className="hover:text-red-500 cursor-pointer"><a href="https://kaumahfullstackdeveloper.netlify.app/">Portfolio</a></li>
                <li className="hover:text-red-500 cursor-pointer">GitHub</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
             <a 
              href="https://kaumahfullstackdeveloper.netlify.app/" 
              target="_blank" 
              className={`group flex items-center gap-4 px-8 py-4 rounded-2xl border transition-all ${
                theme === 'dark' ? 'border-white/10 hover:border-[#FF0000] text-white' : 'border-black/10 hover:border-red-600/30 text-[#0f0f0f]'
              }`}
            >
              <div className="text-right">
                 <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40">Contact Creator</p>
                 <p className="text-sm font-black">Kaumah Portfolio</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-red-600/10 flex items-center justify-center text-[#FF0000] group-hover:scale-110 transition-transform">
                 <ExternalLink size={20} />
              </div>
            </a>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30">
              © 2025 VortexDL Labs
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
