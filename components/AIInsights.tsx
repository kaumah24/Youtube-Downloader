
import React from 'react';
import { Sparkles, BrainCircuit, Target, Lightbulb, Share2, Zap } from 'lucide-react';
import { AIAnalysis } from '../types';

interface AIInsightsProps {
  analysis: AIAnalysis | null;
  loading: boolean;
}

const AIInsights: React.FC<AIInsightsProps> = ({ analysis, loading }) => {
  if (loading) {
    return (
      <div className="glass rounded-[3rem] p-16 flex flex-col items-center justify-center space-y-10 min-h-[450px] shadow-2xl dark:shadow-none">
        <div className="relative">
          <div className="absolute inset-0 bg-red-600/20 rounded-full blur-[60px] animate-pulse"></div>
          <Zap className="relative text-[#FF0000] animate-bounce" size={64} fill="currentColor" />
        </div>
        <div className="text-center space-y-5">
          <h3 className="text-4xl font-black dark:text-white text-[#0f0f0f] tracking-tighter">Analyzing Stream</h3>
          <p className="dark:text-zinc-500 text-zinc-500 text-base max-w-sm mx-auto font-medium leading-relaxed opacity-80">Synchronizing with Gemini models to reconstruct structural intelligence from multi-modal video signals.</p>
        </div>
        <div className="w-full max-w-sm h-3 dark:bg-zinc-900 bg-slate-100 rounded-full overflow-hidden border dark:border-white/5 border-black/5">
          <div className="h-full bg-[#FF0000] animate-[loading_1.5s_infinite]"></div>
        </div>
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className="glass rounded-[3.5rem] p-12 md:p-16 space-y-14 animate-in fade-in slide-in-from-bottom-8 duration-700 shadow-2xl dark:shadow-none">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="p-4.5 bg-[#FF0000] rounded-[1.5rem] text-white shadow-2xl shadow-red-600/40">
            <Sparkles size={28} className="fill-current" />
          </div>
          <div>
            <h3 className="text-3xl font-black dark:text-white text-[#0f0f0f] tracking-tight">Signal Summary</h3>
            <p className="text-[10px] dark:text-zinc-500 text-zinc-400 font-black uppercase tracking-[0.3em] mt-1.5">Intelligence by Gemini 3 Flash</p>
          </div>
        </div>
        <button className="p-4 dark:hover:bg-white/5 hover:bg-black/5 rounded-2xl dark:text-zinc-500 text-zinc-400 transition-all border dark:border-white/5 border-black/5 active:scale-90">
          <Share2 size={20} />
        </button>
      </div>

      <div className="space-y-8">
        <div className="flex items-center gap-3 text-[#FF0000] font-black text-xs uppercase tracking-[0.3em]">
          <Target size={18} />
          <span>Core Extract</span>
        </div>
        <div className="relative p-10 dark:bg-white/[0.02] bg-slate-50 border dark:border-white/5 border-black/5 rounded-[2rem] overflow-hidden">
           <p className="dark:text-zinc-200 text-[#0f0f0f] leading-relaxed text-2xl font-bold italic tracking-tight relative z-10">
            "{analysis.summary}"
          </p>
          <Sparkles size={80} className="absolute -top-4 -right-4 opacity-[0.03] dark:opacity-[0.05] text-[#FF0000]" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="space-y-10">
          <div className="flex items-center gap-3 text-emerald-500 font-black text-xs uppercase tracking-[0.3em]">
            <Lightbulb size={18} />
            <span>Key Vectors</span>
          </div>
          <ul className="space-y-8">
            {analysis.keyTakeaways.map((item, i) => (
              <li key={i} className="flex gap-6 group">
                <span className="text-white font-black shrink-0 w-10 h-10 flex items-center justify-center bg-emerald-500 rounded-2xl text-xs shadow-lg shadow-emerald-500/20 transition-transform group-hover:scale-110">{i + 1}</span>
                <span className="dark:text-zinc-400 text-zinc-600 text-base font-bold leading-relaxed group-hover:dark:text-white group-hover:text-black transition-colors">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-10">
          <div className="flex items-center gap-3 dark:text-zinc-500 text-zinc-400 font-black text-xs uppercase tracking-[0.3em]">
            <span>Semantic Matrix</span>
          </div>
          <div className="flex flex-wrap gap-4">
            {analysis.topics.map((tag, i) => (
              <span 
                key={i} 
                className="px-6 py-4 dark:bg-white/5 bg-white border dark:border-white/5 border-black/5 rounded-2xl dark:text-zinc-400 text-zinc-600 text-[11px] font-black uppercase tracking-widest cursor-default hover:border-[#FF0000]/50 dark:hover:border-[#FF0000]/50 hover:text-[#FF0000] transition-all hover:-translate-y-1 shadow-sm"
              >
                #{tag.replace(/\s+/g, '').toLowerCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
