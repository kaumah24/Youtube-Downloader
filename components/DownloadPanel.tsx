
import React, { useState } from 'react';
import { Download, FileVideo, FileAudio, CheckCircle2, ChevronRight, Youtube } from 'lucide-react';
import { DownloadOption, DownloadFormat, DownloadQuality } from '../types';

const OPTIONS: DownloadOption[] = [
  { format: 'MP4', quality: '1080p', size: '215.4 MB' },
  { format: 'MP4', quality: '720p', size: '92.1 MB' },
  { format: 'MP3', quality: '320kbps', size: '14.8 MB' },
  { format: 'MP3', quality: '128kbps', size: '6.2 MB' },
];

const DownloadPanel: React.FC = () => {
  const [downloading, setDownloading] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);

  const startDownload = (id: string) => {
    if (downloading) return;
    setDownloading(id);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloading(null);
          setCompleted([...completed, id]);
          return 100;
        }
        return prev + Math.random() * 25;
      });
    }, 200);
  };

  return (
    <div className="glass rounded-[3rem] p-10 space-y-10 shadow-2xl dark:shadow-none">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-black flex items-center gap-3 dark:text-white text-[#0f0f0f] tracking-tight">
          <div className="p-2.5 bg-[#FF0000]/10 rounded-xl">
            <Download size={20} className="text-[#FF0000]" />
          </div>
          Assets
        </h3>
        <div className="flex items-center gap-2 text-[9px] font-black dark:text-zinc-500 text-zinc-400 uppercase tracking-[0.2em] bg-zinc-100 dark:bg-[#252525] px-4 py-2 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF0000] animate-pulse"></span>
          Ready
        </div>
      </div>

      <div className="space-y-4">
        {OPTIONS.map((opt, idx) => {
          const optId = `${opt.format}-${opt.quality}`;
          const isCurrent = downloading === optId;
          const isDone = completed.includes(optId);

          return (
            <div 
              key={optId}
              className={`group flex flex-col p-6 rounded-[1.8rem] border transition-all duration-500 ${
                isCurrent 
                ? 'bg-[#FF0000]/10 border-[#FF0000]/50' 
                : 'dark:bg-[#1e1e1e] bg-slate-50 border-black/5 hover:border-[#FF0000]/30 hover:shadow-2xl hover:shadow-red-600/5'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className={`p-3.5 rounded-2xl transition-all group-hover:scale-110 group-hover:rotate-6 ${
                    opt.format === 'MP4' 
                    ? 'bg-red-500/10 text-[#FF0000]' 
                    : 'bg-zinc-500/10 text-zinc-500 dark:text-zinc-400'
                  }`}>
                    {opt.format === 'MP4' ? <FileVideo size={24} /> : <FileAudio size={24} />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black dark:text-white text-[#0f0f0f] tracking-tight">{opt.format}</span>
                      <span className="text-[9px] dark:text-zinc-500 text-zinc-500 bg-white dark:bg-zinc-800 border dark:border-zinc-700 px-2 py-0.5 rounded-md font-black uppercase tracking-widest">
                        {opt.quality}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mt-1 block">{opt.size}</span>
                  </div>
                </div>

                <button
                  onClick={() => startDownload(optId)}
                  disabled={isCurrent || isDone}
                  className={`min-w-[120px] flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 active:scale-95 ${
                    isDone 
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 cursor-default' 
                      : isCurrent
                        ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400'
                        : 'bg-[#0f0f0f] dark:bg-white text-white dark:text-[#0f0f0f] hover:bg-[#FF0000] dark:hover:bg-[#FF0000] dark:hover:text-white shadow-xl hover:shadow-red-600/30'
                  }`}
                >
                  {isDone ? (
                    <><CheckCircle2 size={12} /><span>Done</span></>
                  ) : isCurrent ? (
                    <span>{Math.round(progress)}%</span>
                  ) : (
                    <span className="flex items-center gap-2">Get <ChevronRight size={14} /></span>
                  )}
                </button>
              </div>

              {isCurrent && (
                <div className="mt-5 w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className="h-full bg-[#FF0000] transition-all duration-300 ease-out shadow-[0_0_10px_rgba(255,0,0,0.5)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="pt-8 border-t dark:border-white/5 border-black/5 text-center">
        <p className="text-[9px] dark:text-zinc-600 text-zinc-400 uppercase tracking-[0.4em] font-black">
          High fidelity recovery active
        </p>
      </div>
    </div>
  );
};

export default DownloadPanel;
